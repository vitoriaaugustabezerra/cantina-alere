// Web Push (RFC 8291 aes128gcm + VAPID RFC 8292) só com WebCrypto. Funciona no Deno e no Node 20+.
const te=new TextEncoder();
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');s+='='.repeat((4-s.length%4)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
const cat=(...a)=>{const r=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let o=0;for(const x of a){r.set(x,o);o+=x.length}return r};
async function hmac(key,data){const k=await crypto.subtle.importKey('raw',key,{name:'HMAC',hash:'SHA-256'},false,['sign']);return new Uint8Array(await crypto.subtle.sign('HMAC',k,data))}
export async function encrypt(sub,payload,salt=crypto.getRandomValues(new Uint8Array(16)),asPair=null){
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
export async function vapidAuth(endpoint,jwk,subject){
  const aud=new URL(endpoint).origin;
  const h=b64u(te.encode(JSON.stringify({typ:'JWT',alg:'ES256'})));
  const p=b64u(te.encode(JSON.stringify({aud,exp:Math.floor(Date.now()/1000)+12*3600,sub:subject})));
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,te.encode(h+'.'+p));
  const pub=b64u(cat(new Uint8Array([4]),ub64(jwk.x),ub64(jwk.y)));
  return `vapid t=${h}.${p}.${b64u(sig)}, k=${pub}`;
}
export async function sendPush(sub,payload,jwk,subject){
  const body=await encrypt(sub,payload);
  return fetch(sub.endpoint,{method:'POST',headers:{'Content-Encoding':'aes128gcm','Content-Type':'application/octet-stream',TTL:'3600',Urgency:'high',Authorization:await vapidAuth(sub.endpoint,jwk,subject)},body});
}
