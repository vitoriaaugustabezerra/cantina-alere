// Cantina Alere — função avisar-pronto (Supabase Edge Function)
const VAPID = JSON.parse(Deno.env.get('VAPID_JWK') ?? '{}'); // chave privada VAPID (secret no Supabase)

// deno-lint-ignore-file
// Web Push (RFC 8291 aes128gcm + VAPID RFC 8292) só com WebCrypto. Funciona no Deno e no Node 20+.
const te=new TextEncoder();
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');s+='='.repeat((4-s.length%4)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const cat=(...a)=>{const r=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let o=0;for(const x of a){r.set(x,o);o+=x.length}return r};
async function hmac(key,data){const k=await crypto.subtle.importKey('raw',key,{name:'HMAC',hash:'SHA-256'},false,['sign']);return new Uint8Array(await crypto.subtle.sign('HMAC',k,data))}
async function encrypt(sub,payload,salt=crypto.getRandomValues(new Uint8Array(16)),asPair=null){
  const uaPub=ub64(sub.keys.p256dh),auth=ub64(sub.keys.auth);
  const as=asPair||await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);
  const asPub=new Uint8Array(await crypto.subtle.exportKey('raw',as.publicKey));
  const uaKey=await crypto.subtle.importKey('raw',uaPub,{name:'ECDH',namedCurve:'P-256'},false,[]);
  const ecdh=new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:uaKey},as.privateKey,256));
  const prkKey=await hmac(auth,ecdh);
  const ikm=await hmac(prkKey,cat(te.encode('WebPush: info\0'),uaPub,asPub,new Uint8Array([1])));
  const prk=await hmac(salt,ikm);
  const cek=(await hmac(prk,cat(te.encode('Content-Encoding: aes128gcm\0'),new Uint8Array([1])))).slice(0,16);
  const nonce=(await hmac(prk,cat(te.encode('Content-Encoding: nonce\0'),new Uint8Array([1])))).slice(0,12);
  const k=await crypto.subtle.importKey('raw',cek,'AES-GCM',false,['encrypt']);
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:nonce},k,cat(te.encode(payload),new Uint8Array([2]))));
  const rs=new Uint8Array([0,0,16,0]);
  return cat(salt,rs,new Uint8Array([asPub.length]),asPub,ct);
}
async function vapidAuth(endpoint,jwk,subject){
  const aud=new URL(endpoint).origin;
  const h=b64u(te.encode(JSON.stringify({typ:'JWT',alg:'ES256'})));
  const p=b64u(te.encode(JSON.stringify({aud,exp:Math.floor(Date.now()/1000)+12*3600,sub:subject})));
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,te.encode(h+'.'+p));
  const pub=b64u(cat(new Uint8Array([4]),ub64(jwk.x),ub64(jwk.y)));
  return `vapid t=${h}.${p}.${b64u(sig)}, k=${pub}`;
}
async function sendPush(sub,payload,jwk,subject){
  const body=await encrypt(sub,payload);
  return fetch(sub.endpoint,{method:'POST',headers:{'Content-Encoding':'aes128gcm','Content-Type':'application/octet-stream',TTL:'3600',Urgency:'high',Authorization:await vapidAuth(sub.endpoint,jwk,subject)},body});
}

// ---------- Função: avisa o aluno que o pedido ficou pronto ----------
const SITE = 'https://vitoriaaugustabezerra.github.io/cantina-alere/';
const BASE = Deno.env.get('SUPABASE_URL')!;
const KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? Deno.env.get('SUPABASE_SECRET_KEY')!;
const H: Record<string, string> = { apikey: KEY, 'Content-Type': 'application/json' };
if (KEY.startsWith('eyJ')) H.Authorization = 'Bearer ' + KEY;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'apikey, content-type, authorization, x-client-info', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const resp = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  try {
    const { id, teste, sub } = await req.json();
    if (teste && sub && typeof sub.endpoint === 'string') { // botão "Testar aviso" do site
      const r = await sendPush(sub, JSON.stringify({ title: 'Cantina Alere', body: 'Teste: os avisos de pedido pronto estão funcionando neste aparelho.', tag: 'teste', url: SITE }), VAPID, SITE);
      return resp({ teste: r.status, detalhe: r.ok ? '' : (await r.text()).slice(0, 300) });
    }
    if (typeof id !== 'string' || id.length > 40) return resp({ erro: 'id inválido' }, 400);
    const q = encodeURIComponent(id);
    const p = await (await fetch(`${BASE}/rest/v1/pedidos?id=eq.${q}&select=n,dados`, { headers: H })).json();
    const o = p?.[0]?.dados;
    if (!o || o.st !== 'pronto') return resp({ enviados: 0, motivo: 'pedido não está pronto' });
    const subs = await (await fetch(`${BASE}/rest/v1/avisos?pedido_id=eq.${q}&select=endpoint,sub`, { headers: H })).json();
    const nome = String(o.nome || '').split(' ')[0];
    const onde = o.slot && !/totem|balcão/i.test(o.slot) ? ` (${o.slot})` : '';
    const msg = JSON.stringify({ title: 'Seu pedido está pronto!', body: `${nome}, retire o pedido #${p[0].n} no balcão${onde}.`, tag: 'pedido-' + id, url: SITE });
    let enviados = 0;
    for (const s of subs || []) {
      try { const r = await sendPush(s.sub, msg, VAPID, SITE); if (r.ok) enviados++; else console.log('push', r.status, await r.text()); }
      catch (e) { console.log('push erro', String(e)); }
    }
    await fetch(`${BASE}/rest/v1/avisos?pedido_id=eq.${q}`, { method: 'DELETE', headers: H });
    return resp({ enviados });
  } catch (e) { return resp({ erro: String(e) }, 500); }
});
