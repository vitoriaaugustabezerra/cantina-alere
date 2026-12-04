{

{
const CAT=[
 ['Feitos na hora','bowl',[['Cuscuz',6,1],['Misto quente',8],['Ovo',2],['Tapioca',7,1]]],
 ['Lanches','salg',[['Salgado',10],['Coxinha de carne de sol',11],['Fatia de bolo',8],['Brownie',9],['Rosquinhas de queijo (5 un.)',6],['Palito de queijo',5],['Sanduíche natural',10],['Dindin',6.5]]],
 ['Salgadinhos','bag',[['Cheetos',5],['Doritos',6],['Fandangos',4],['Ruffles',5],['Cebolitos',5]]],
 ['Diversos','candy',[['Barra de cereal',3],['Biscoito Amori',4.5],['Biscoito Waffer',4],['Biscoito Oreo',2.5],['Biscoito Mini Oreo',4],['Biscoito Animados',4],['Bolinho Animados',3],['Fini',2],['Halls',2.5],['Jujuba',1.5],['Mentos',3.5],['Paçoquinha',1],['Tub-in',4],['Look',5],['Amendoim',2],['Pastilha Minty',2],['Cocada',2.5],['Tijolo de doce de leite',3.5],['Doce de leite',2],['Cookies',12],['Bold Tube',12],['Barra de proteína',13]]],
 ['Chocolates','bar',[['Bis Xtra, Lacta, KitKat ou 5Star',6],['Brigadeiro',2.5],['Sonho de Valsa, Ouro Branco ou Oreo',3],['Snickers',6],['Trufa',4],["M&M's",7],['Palha italiana',6],['Tortuguita',2.5],['Batom Garoto',3]]],
 ['Café','cup',[['Café meio (com ou sem açúcar)',2],['Café cheio (com ou sem açúcar)',3],['Café com leite cheio',5],['Copo de leite meio',3],['Copo de leite cheio',5]]],
 ['Sucos','glass',[['Suco de polpa acerola',6],['Suco de polpa maracujá ou cajá',7],['Kapo',4]]],
 ['Refrigerantes','can',[['Refrigerante lata',6],['Refrigerante PET',4],['Coca-Cola Café',4],['Coca-Cola 600 ml',8]]],
 ['Outras bebidas','glass',[['Água sem gás',3],['Água com gás',4],['Água de coco',6],['Danone',6],['YoPRO',12],['H2O',6.5],['Nescau',3.5],['Nescau Zero Lactose',4.5],['Cajuína',7.5]]],
 ['Energéticos','can',[['Monster 473 ml',15],['Red Bull 250 ml',14]]]];
const MENU=CAT.flatMap(([c,ic,its],ci)=>its.map(([nome,preco,ad],ii)=>({id:ci+'-'+ii,cat:c,ic,nome,preco,ad:!!ad})));
const CATS=['Todos',...CAT.map(c=>c[0])];
const ADDS=[['frango','Frango',3],['queijo','Queijo',2],['presunto','Presunto',2],['ovo','Ovo',2]];
const SLOTS=['08h20','09h00','09h25','10h00','11h20','14h40','15h35','16h00','17h00'];
const smin=x=>+x.slice(0,2)*60+ +x.slice(3);
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const corte=()=>S.corte??10;
const HORARIO={1:[420,1020],2:[420,1020],3:[420,1020],4:[420,1020],5:[420,1020],6:[480,600]};
const HTXT='segunda a sexta, das 07h às 17h, e sábado, das 08h às 10h';
const horario=()=>HORARIO[new Date().getDay()]||null;
const aberto=()=>{if(S.teste)return true;const h=horario(),n=nowMin();return !!h&&n>=h[0]&&n<h[1]};
const semIntervalo=()=>new Date().getDay()===6;
const BALCAO='Retirada no balcão';
const slotsHoje=()=>{if(semIntervalo())return[];const h=horario();return h?SLOTS.filter(x=>smin(x)<=h[1]):SLOTS};
const fechado=x=>{const n=nowMin();if(S.teste&&!SLOTS.some(y=>smin(y)-corte()>n))return false;return smin(x)-corte()<=n};
const fechadaHTML=(t)=>`<section class="hero"><h1>${t}</h1><p>A cantina recebe pedidos pelo site de <b>${HTXT}</b>.</p></section>`;
const TURMAS=['1º ano','2º ano','3º ano','4º ano','5º ano','6º ano','7º ano','8º ano','9º ano','1º EM','2º EM','3º EM','Pré-vestibular'];
const FUNC='Funcionário';
const STS=['novo','preparando','pronto','entregue'];
const STL={novo:'Recebido',preparando:'Preparando',pronto:'Pronto para retirar',entregue:'Entregue'};
const N='#1d3461',G='#b8955a',B='#2b5ea8',BR='#7a4a2a';
const IC={
 bowl:`<path d="M5 26h38a19 15 0 0 1-38 0z" fill="${N}"/><path d="M10 26a14 12 0 0 1 28 0z" fill="${G}"/><path d="M15 22q9-8 18 0" stroke="#fff6d8" stroke-width="2" fill="none"/>`,
 salg:`<path d="M24 6C16 18 10 26 10 32a14 10 0 0 0 28 0c0-6-6-14-14-26z" fill="#d38b35"/><path d="M14 33a10 7 0 0 0 20 0" stroke="${G}" stroke-width="3" fill="none"/>`,
 bag:`<path d="M10 8l4 4 4-4 4 4 4-4 4 4 4-4 4 4v28l-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4z" fill="${B}"/><circle cx="24" cy="26" r="7" fill="${G}"/>`,
 candy:`<circle cx="24" cy="24" r="10" fill="${G}"/><path d="M14 24L4 16v16zM34 24l10-8v16z" fill="${N}"/><path d="M19 20q5 4 10 0" stroke="#fff6d8" stroke-width="2" fill="none"/>`,
 bar:`<rect x="10" y="8" width="28" height="34" rx="3" fill="${BR}"/><path d="M10 19h28M10 30h28M24 8v34" stroke="#5a3218" stroke-width="2"/><path d="M10 8h28v8H10z" fill="${B}"/>`,
 cup:`<path d="M9 18h26v12a10 10 0 0 1-10 10h-6A10 10 0 0 1 9 30z" fill="${N}"/><path d="M35 21h3a5 5 0 0 1 0 10h-3" stroke="${N}" stroke-width="3" fill="none"/><path d="M17 6q-3 4 0 8M23 6q-3 4 0 8" stroke="${G}" stroke-width="2.5" fill="none"/>`,
 glass:`<path d="M12 8h24l-3 34H15z" fill="#dfe8f6"/><path d="M13.5 20h21l-2 22H15.5z" fill="${G}"/><path d="M27 8l5-6" stroke="${N}" stroke-width="3"/>`,
 can:`<rect x="13" y="6" width="22" height="36" rx="5" fill="${B}"/><path d="M13 18h22v10H13z" fill="${N}"/><path d="M26 19l-5 5h5l-4 5" stroke="${G}" stroke-width="2" fill="none"/>`};
const icon=(k,s=32)=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">${IC[k]}</svg>`;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const hm=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const item=id=>MENU.find(m=>m.id===id);
const byName=n=>MENU.find(m=>m.nome===n);
const K='cantina-alere-demo-v6';
function seed(){const t=Date.now(),L=(n,q,a=[])=>{const m=byName(n);return{n:m.nome+(a.length?' + '+a.join(', '):''),q,p:m.preco+a.length*(a.includes('frango')?3:2)}};
 return{seq:108,saldo:50,off:[],est:{},vales:[{n:'V1',nome:'Maria Clara',turma:'6º A',resp:'Ana (mãe)',valor:15,obs:'',usado:false,t:Date.now()-3e6}],mine:[],orders:[
 {n:101,nome:'Lucas Gabriel',turma:'7º B',slot:SLOTS[0],itens:[L('Cuscuz',1,['frango']),L('Cajuína',1)],obs:'',total:16.5,pag:'Pix',origem:'App',st:'entregue',t:t-36e5},
 {n:104,nome:'Ana Luíza',turma:'8º A',slot:SLOTS[0],itens:[L('Cuscuz',1,['queijo']),L('Suco de polpa maracujá ou cajá',1)],obs:'Suco de cajá',total:15,pag:'Pix',origem:'App',st:'preparando',t:t-9e5},
 {n:105,nome:'Pedro Henrique',turma:'9º B',slot:SLOTS[0],itens:[L('Tapioca',1,['frango']),L('Nescau',1)],obs:'',total:13.5,pag:'Crédito',origem:'App',st:'novo',t:t-6e5},
 {n:106,nome:'Maria Clara',turma:'6º A',slot:SLOTS[1],itens:[L('Coxinha de carne de sol',1),L('Refrigerante lata',1)],obs:'Guaraná',total:17,pag:'Cartão',origem:'App',st:'novo',t:t-4e5},
 {n:107,nome:'João Victor',turma:'',slot:'Agora (totem)',itens:[L('Misto quente',1),L('Água sem gás',1)],obs:'',total:11,pag:'Pix',origem:'Totem',st:'pronto',t:t-2e5}]}}
// ---------- Dados: banco (Supabase) ou, sem configuração, só neste aparelho ----------
const CFG=['off','est','lim','limT','corte','teste'];
const diaDe=t=>new Date(t-3*36e5).toISOString().slice(0,10);
const DIA=()=>diaDe(Date.now());
const CONF=window.CANTINA_CONFIG||{};
let db=null;try{if(CONF.url&&CONF.chave&&window.supabase&&!/COLE_AQUI/.test(CONF.url+CONF.chave))db=window.supabase.createClient(CONF.url,CONF.chave)}catch(e){db=null}
const LK='cantina-alere-aparelho-v1';
function loadLocal(){let v={};try{v=JSON.parse(localStorage.getItem(LK))||{}}catch(e){}return{mine:v.dia===DIA()?(v.mine||[]):[],saldo:v.saldo??50}}
function saveLocal(){try{localStorage.setItem(LK,JSON.stringify({dia:DIA(),mine:S.mine,saldo:S.saldo}))}catch(e){}}
function load(){
 if(db)return{seq:100,off:[],est:{},lim:2,limT:2,vales:[],orders:[],...loadLocal()};
 try{const v=JSON.parse(localStorage.getItem(K));if(v&&v.orders){v.lim??=2;v.limT??=2;v.est??={};v.vales??=[];return v}}catch(e){}const s=seed();s.lim=2;s.limT=2;return s}
let S=load();
let pronto=!db,syncErr='',base={o:{},v:{},c:{}};
const pend=new Set(),noBanco=new WeakSet();
const proxN=()=>Math.max(100,...S.orders.map(x=>x.n))+1;
const rowO=o=>({id:diaDe(o.t)+'-'+o.n,dia:diaDe(o.t),n:o.n,dados:o});
const rowV=v=>({id:v.n,dia:diaDe(v.t),usado:!!v.usado,dados:v});
function net(msg,erro){let el=document.getElementById('net');if(!msg){el&&el.remove();return}if(!el){el=document.createElement('div');el.id='net';el.setAttribute('role','status');document.body.appendChild(el)}el.className='net'+(erro?' erro':'');el.textContent=msg}
function falhou(e){syncErr=(e&&e.message)||'erro';net('Sem conexão com o banco. Tentando de novo…',true)}
function ok(){if(syncErr){syncErr='';net('')}}
async function up(tab,row,map,key){try{const{error}=await db.from(tab).upsert(row);if(error)throw error;ok();if(tab==='pedidos'&&row.dados.st==='pronto'&&typeof mandarPronto==='function')mandarPronto(row.id)}catch(e){delete map[key];falhou(e)}}
async function inserir(o){
 for(let i=0;i<12;i++){
  let error;try{({error}=await db.from('pedidos').insert(rowO(o)))}catch(e){error=e}
  if(!error){pend.delete(o);noBanco.add(o);base.o[o.n]=JSON.stringify(o);ok();save();if(S.mine.includes(o.n))registrarAviso(o);return}
  if(error.code!=='23505'){pend.delete(o);falhou(error);return}
  // outro aparelho pegou o mesmo número ao mesmo tempo: usa o próximo
  const old=o.n;o.n=proxN();const mi=S.mine.indexOf(old);if(mi>=0)S.mine[mi]=o.n;saveLocal();
  try{render()}catch(e){}
 }}
function save(){
 if(!db){try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}return}
 saveLocal();if(!pronto)return;
 S.orders.forEach(o=>{if(pend.has(o))return;if(!noBanco.has(o)){pend.add(o);inserir(o);return}const s=JSON.stringify(o);if(base.o[o.n]!==s){base.o[o.n]=s;up('pedidos',rowO(o),base.o,o.n)}});
 S.vales.forEach(v=>{const s=JSON.stringify(v);if(base.v[v.n]!==s){base.v[v.n]=s;up('vales',rowV(v),base.v,v.n)}});
 CFG.forEach(k=>{const s=JSON.stringify(S[k]??null);if(base.c[k]!==s){base.c[k]=s;up('config',{chave:k,valor:S[k]??null},base.c,k)}})}
function aplicarPedido(r){const o=r.dados;o.n=r.n;const s=JSON.stringify(o),i=S.orders.findIndex(x=>x.n===o.n&&!pend.has(x));
 if(i>=0&&JSON.stringify(S.orders[i])===s&&noBanco.has(S.orders[i])){base.o[o.n]=s;return false}
 if(i>=0)S.orders[i]=o;else S.orders.push(o);noBanco.add(o);base.o[o.n]=s;return true}
function aplicarVale(r){const v=r.dados,s=JSON.stringify(v),i=S.vales.findIndex(x=>x.n===v.n);base.v[v.n]=s;
 if(i>=0){if(JSON.stringify(S.vales[i])===s)return false;S.vales[i]=v}else S.vales.push(v);return true}
function aplicarCfg(r){const s=JSON.stringify(r.valor);base.c[r.chave]=s;if(JSON.stringify(S[r.chave]??null)===s)return false;S[r.chave]=r.valor;return true}
const ordenar=()=>{S.orders.sort((a,b)=>a.t-b.t);S.vales.sort((a,b)=>a.t-b.t)};
async function baixar(){
 const d=DIA();
 const[p,v,c]=await Promise.all([db.from('pedidos').select('n,dados').eq('dia',d).order('n'),db.from('vales').select('dados').or(`dia.eq.${d},usado.eq.false`),db.from('config').select('chave,valor')]);
 const e=p.error||v.error||c.error;if(e)throw e;
 const antes=JSON.stringify([S.orders,S.vales,CFG.map(k=>S[k])]);
 const locO=S.orders.filter(o=>pend.has(o)||!noBanco.has(o)),srvV=new Set(v.data.map(x=>x.dados.n)),locV=S.vales.filter(x=>!srvV.has(x.n)&&base.v[x.n]===undefined);
 S.orders=[];base.o={};p.data.forEach(aplicarPedido);S.orders.push(...locO);
 S.vales=[];base.v={};v.data.forEach(aplicarVale);S.vales.push(...locV);
 c.data.forEach(aplicarCfg);ordenar();
 return antes!==JSON.stringify([S.orders,S.vales,CFG.map(k=>S[k])])}
async function iniciar(){
 if(!db){if(['cozinha','dono','painel'].includes(route())&&window.TELA)net('Modo demonstração: o banco ainda não foi configurado, os pedidos ficam só neste aparelho.');return}
 try{await baixar();ok()}catch(e){falhou(e);render();setTimeout(iniciar,5000);return}
 pronto=true;vistos=keys();S.orders.forEach(o=>{if(S.mine.includes(o.n))stMine[o.n]=o.st});render();save();
 const muda=f=>x=>{try{if(x.new&&Object.keys(x.new).length&&f(x.new)){ordenar();aoMudar()}}catch(e){}};
 db.channel('cantina')
  .on('postgres_changes',{event:'*',schema:'public',table:'pedidos'},muda(r=>r.dia===DIA()&&aplicarPedido(r)))
  .on('postgres_changes',{event:'*',schema:'public',table:'vales'},muda(aplicarVale))
  .on('postgres_changes',{event:'*',schema:'public',table:'config'},muda(aplicarCfg))
  .subscribe();
 const rever=async()=>{try{if(await baixar())aoMudar();ok();save()}catch(e){falhou(e)}};
 setInterval(rever,15000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)rever()});
 window.addEventListener('online',rever)}

// ---------- Aviso de pedido pronto com o site fechado (Web Push) ----------
const PUSH_OK='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent),INSTALADO=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let swReg=null,pushSub=null;
if(PUSH_OK&&['aluno','pais'].includes(window.TELA||''))navigator.serviceWorker.register('sw.js').then(r=>{swReg=r;return r.pushManager.getSubscription()}).then(x=>{pushSub=x;if(x)S.mine.forEach(n=>{const o=S.orders.find(y=>y.n===n);o&&noBanco.has(o)&&registrarAviso(o)})}).catch(()=>{});
const b64u=t=>{const p='='.repeat((4-t.length%4)%4),r=atob((t+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))};
async function ativarPush(){ // chamar dentro de um toque do usuário
 if(!PUSH_OK||!db||!CONF.vapid)return false;
 try{const p=await Notification.requestPermission();notifOk=p==='granted';if(!notifOk)return false;
  swReg=swReg||await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;
  pushSub=await swReg.pushManager.getSubscription()||await swReg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(CONF.vapid)});
  S.mine.forEach(n=>{const o=S.orders.find(y=>y.n===n);o&&noBanco.has(o)&&registrarAviso(o)});return true}catch(e){return false}}
const avisoFeito=new Set();
function registrarAviso(o){if(!pushSub||!db||o.st==='entregue')return;const id=rowO(o).id;if(avisoFeito.has(id))return;avisoFeito.add(id);
 db.from('avisos').insert({pedido_id:id,endpoint:pushSub.endpoint,sub:pushSub.toJSON()}).then(({error})=>{if(error&&error.code!=='23505')avisoFeito.delete(id)},()=>avisoFeito.delete(id))}
async function testarPush(){
 if(IOS&&!INSTALADO)return net('No iPhone o aviso só funciona pelo ícone da Tela de Início: Compartilhar → Adicionar à Tela de Início.',true);
 if(!PUSH_OK)return net('Este navegador não aceita avisos. Use o Chrome (Android) ou o ícone da Tela de Início (iPhone).',true);
 if('Notification' in window&&Notification.permission==='denied')return net('As notificações estão bloqueadas para este site. Libere nas configurações do navegador (ícone de cadeado ao lado do endereço).',true);
 net('Preparando o teste…');
 if(!await ativarPush()||!pushSub)return net('Não consegui ativar os avisos neste aparelho. Confira se permitiu as notificações.',true);
 try{const r=await fetch(CONF.url+'/functions/v1/'+(CONF.funcao||'avisar-pronto'),{method:'POST',headers:{'Content-Type':'application/json',apikey:CONF.chave},body:JSON.stringify({teste:true,sub:pushSub.toJSON()})});const j=await r.json();
  if(j.teste>=200&&j.teste<300)net('Aviso de teste enviado! Deve aparecer em alguns segundos. Se não aparecer, as notificações do navegador estão desligadas no celular.');
  else net('O serviço de avisos recusou ('+(j.teste||r.status)+'). Me mande um print desta mensagem. '+(j.detalhe||j.erro||''),true)}
 catch(e){net('Não consegui falar com o servidor de avisos. Confira a internet.',true)}
 setTimeout(()=>net(''),15000)}
const avisados=new Set();
function mandarPronto(id){if(avisados.has(id))return;avisados.add(id);
 fetch(CONF.url+'/functions/v1/'+(CONF.funcao||'avisar-pronto'),{method:'POST',headers:{'Content-Type':'application/json',apikey:CONF.chave},body:JSON.stringify({id})}).catch(()=>avisados.delete(id))}
const carts={aluno:{},totem:{}};
const form={nome:'',turma:'',tipo:'',slot:'',pag:'Pix',obs:''};
let paisMode=false,busca='',vf={nome:'',turma:'',resp:'',valor:15,outro:'',obs:''},verr='',kslot='',estQ='',cat='Todos',kcat='Todos',kstep='splash',kname='',kpag='Pix',kdone=null,err='',ktimer=0,opt=null,owner=false,pin='',pinErr='',email='',entrando=false;
const PIN='1234';
const ROUTES=['aluno','pais','totem','cozinha','painel','dono'];
const TELA=window.TELA||'';
const route=()=>{const h=location.hash.slice(1);if(TELA)return TELA==='pais'&&h==='aluno'?'aluno':TELA;return ROUTES.includes(h)?h:'aluno'};
const unit=l=>item(l.id).preco+l.adds.reduce((a,k)=>a+ADDS.find(x=>x[0]===k)[2],0);
const lname=l=>item(l.id).nome+(l.adds.length?' + '+l.adds.join(', '):'');
const sum=c=>Object.values(c).reduce((a,l)=>a+unit(l)*l.q,0);
const count=c=>Object.values(c).reduce((a,l)=>a+l.q,0);
const inCart=(c,id)=>Object.values(c).filter(l=>l.id===id).reduce((a,l)=>a+l.q,0);
const CUS=byName('Cuscuz').id;
const vagaAgora=()=>{const n=nowMin();return SLOTS.find(x=>smin(x)>=n)||SLOTS[SLOTS.length-1]};
const TAP=byName('Tapioca').id;
const LIMS=[CUS,TAP];
const isLim=id=>!semIntervalo()&&LIMS.includes(id);
const MIS=byName('Misto quente').id,HORA=[CUS,TAP,MIS];
const precisaHora=id=>!semIntervalo()&&HORA.includes(id);
const cartHora=c=>Object.values(c).some(l=>precisaHora(l.id));
const limOf=id=>id===TAP?S.limT:S.lim;
const usado=(s,id=CUS)=>{const nm=item(id).nome;return S.orders.filter(o=>(o.vaga||o.slot)===s).reduce((a,o)=>a+o.itens.filter(i=>i.n.startsWith(nm)).reduce((b,i)=>b+i.q,0),0)};
const resta=(s,id=CUS)=>Math.max(0,limOf(id)-usado(s,id));
const cusCart=(c,id=CUS)=>inCart(c,id);
const livres=(id,c)=>slotsHoje().filter(s=>!fechado(s)&&resta(s,id)-inCart(c,id)>0);
const estoura=(c,s)=>LIMS.filter(isLim).find(id=>inCart(c,id)>resta(s,id));
const estOf=id=>S.est&&S.est[id]!=null?S.est[id]:null;
const semEst=id=>estOf(id)!==null&&estOf(id)<=0;
const isOff=id=>S.off.includes(id)||semEst(id);
const cabe=(c,id,n=1)=>estOf(id)===null||inCart(c,id)+n<=estOf(id);
const faltaEst=c=>[...new Set(Object.values(c).map(l=>l.id))].find(id=>!cabe(c,id,0));
const ultimas=id=>{const e=estOf(id);return e!==null&&e>0&&e<=5?`<p style="color:var(--red);font-weight:600">${e===1?'Última unidade':'Últimas '+e+' unidades'}</p>`:''};
const slotDo=m=>m==='totem'?vagaAgora():form.slot;
function addLine(m,id,adds,q=1){const k=id+'|'+[...adds].sort().join(',');const c=carts[m];c[k]=c[k]||{id,adds:[...adds].sort(),q:0};c[k].q+=q;if(c[k].q<=0)delete c[k]}

function ctl(mode,m){if(isOff(m.id))return'';const q=inCart(carts[mode],m.id);
 if(isLim(m.id)&&!livres(m.id,carts[mode]).length)return`<span class="err" style="margin:0">${q?q+' na sacola · limite':'Esgotado'}<br>hoje</span>`;
 if(m.ad||precisaHora(m.id))return`<button class="add" data-a="opt" data-m="${mode}" data-id="${m.id}">${q?'+ Outro ('+q+')':'Escolher'}</button>`;
 return q?`<div class="qty"><button data-a="rem" data-m="${mode}" data-id="${m.id}" aria-label="Tirar um">−</button><b>${q}</b><button data-a="add" data-m="${mode}" data-id="${m.id}" aria-label="Mais um" ${cabe(carts[mode],m.id)?'':'disabled'}>+</button></div>`
 :`<button class="add" data-a="add" data-m="${mode}" data-id="${m.id}">Adicionar</button>`}
const card=(mode,m)=>`<article class="item ${isOff(m.id)?'off':''}"><div class="ic">${icon(m.ic)}</div><div><h3>${m.nome}</h3>${m.ad?'<p>Adicionais: frango +R$ 3 · queijo ou presunto +R$ 2</p>':''}${ultimas(m.id)}${isLim(m.id)?`<p><b>Máx. ${limOf(m.id)} por horário</b>${' · escolha o horário ao pedir'}</p>`:precisaHora(m.id)?'<p>Escolha o horário ao pedir</p>':''}<span class="price">${brl(m.preco)}</span></div><div class="ctl">${ctl(mode,m)}</div></article>`;
const bagLines=(c,m)=>Object.entries(c).map(([k,l])=>`<div class="line" style="align-items:center"><span>${l.q}× ${lname(l)}</span><span style="display:flex;align-items:center;gap:4px"><span class="price">${brl(unit(l)*l.q)}</span><button data-a="del" data-m="${m}" data-k="${k}" aria-label="Tirar ${lname(l)}" style="background:transparent;min-width:44px;padding:0;font-size:20px;color:var(--mute)">×</button></span></div>`).join('');

const slotPicker=()=>`<label>Quando vai retirar?</label><div class="wrap">${slotsHoje().map(s=>{const f=fechado(s),x=!f&&estoura(carts.aluno,s);return`<button class="chip" data-a="slot" data-v="${s}" aria-pressed="${s===form.slot}" ${f||x?'disabled':''}>${s}${f?' <small style="font-weight:500;opacity:.8">· encerrado</small>':x?' <small style="font-weight:500;opacity:.8">· lotado</small>':''}</button>`}).join('')}</div><p class="note" style="margin:6px 0 0">Pedidos fecham ${corte()} minutos antes de cada intervalo.</p>`;
function aluno(){if(!aberto())return fechadaHTML('Pedidos fechados agora')+`<section class="band"><h2>Meus pedidos</h2><div id="track" style="margin-top:12px">${track()}</div></section>`;const c=carts.aluno,tot=sum(c),n=count(c);
 const cats=cat==='Todos'?CAT.map(x=>x[0]):[cat];
 return`<section class="hero">${paisMode?`<h1>Escolha o lanche do seu filho</h1><p>Monte o pedido, informe o nome e a turma do aluno e pague por Pix ou cartão. Quando ele chegar ao balcão, o lanche já está pago e separado com o nome dele. <a href="#pais" style="color:var(--goldl)">Prefere deixar um valor?</a></p>`:`<h1>Peça pelo celular e retire no intervalo</h1><p>Escolha no cardápio, pague por Pix, cartão ou crédito da cantina e diga o horário. Seu lanche fica separado com o seu nome.</p>`}</section>
 <section class="band"><div class="shop"><div>
  <div class="cats" role="group" aria-label="Categorias">${CATS.map(k=>`<button class="chip" data-a="cat" data-v="${k}" aria-pressed="${k===cat}">${k}</button>`).join('')}</div>
  ${cats.map(cn=>`<h2 class="pill">${cn}</h2><div class="grid">${MENU.filter(m=>m.cat===cn).map(m=>card('aluno',m)).join('')}</div>`).join('')}
 </div>
 <aside class="bag" id="bag"><h2>Sua sacola</h2>
  ${n?bagLines(c,"aluno")+`<button class="ghost" data-a="clear" style="min-height:36px;font-size:14px">Esvaziar sacola</button>`:'<p class="note">Nada ainda. Toque em “Adicionar” no cardápio.</p>'}
  <div class="total"><span>Total</span><span>${brl(tot)}</span></div>
  ${paisMode?`<label for="resp">Seu nome (responsável)</label><input id="resp" data-f="resp" value="${esc(form.resp||'')}" placeholder="Ex.: Ana, mãe da Maria">`:''}${paisMode?'':`<label>Você é</label><div class="wrap"><button class="chip" data-a="tipo" data-v="aluno" aria-pressed="${form.tipo==='aluno'}">Aluno</button><button class="chip" data-a="tipo" data-v="func" aria-pressed="${form.tipo==='func'}">Funcionário</button></div>`}
  <label for="nome">${paisMode||form.tipo==='aluno'?'Nome do aluno':'Seu nome'}</label><input id="nome" data-f="nome" value="${esc(form.nome)}" autocomplete="name">
  ${paisMode||form.tipo==='aluno'?`<label for="turma">Turma</label><select id="turma" data-f="turma"><option value="">Escolha</option>${TURMAS.map(t=>`<option ${t===form.turma?'selected':''}>${t}</option>`).join('')}</select>`:''}
  ${semIntervalo()?`<label>Retirada</label><p class="obs" style="margin:0">Hoje é dia de prova e não tem intervalo. O pedido fica separado no balcão com o seu nome.</p>`:cartHora(carts.aluno)?slotPicker():`<label>Retirada</label><p class="obs" style="margin:0">Retire no balcão quando quiser, é só falar o seu nome. Só cuscuz, tapioca e misto têm horário.</p>`}
  <label for="obs">Observação (sabor, sem açúcar…)</label><textarea id="obs" data-f="obs">${esc(form.obs)}</textarea>
  <label>Pagamento</label><div class="wrap">${['Pix','Cartão','Crédito'].map(p=>`<button class="chip" data-a="pag" data-v="${p}" aria-pressed="${p===form.pag}">${p==='Crédito'?'Crédito da cantina':p}</button>`).join('')}</div>
  <p class="note">Saldo de crédito (recarregado pelos pais): <b>${brl(S.saldo)}</b></p>
  ${err?`<p class="err" role="alert">${esc(err)}</p>`:''}
  <button class="go" data-a="pay">Pagar ${brl(tot)}</button>
 </aside></div></section>
 <section class="band"><h2>Meus pedidos</h2><p class="note" style="margin:6px 0 0">Quando a cantina marcar seu pedido como pronto, você recebe um aviso no celular, mesmo com o site fechado.${IOS&&!INSTALADO?' <b>No iPhone:</b> toque em Compartilhar → <b>Adicionar à Tela de Início</b> e faça o pedido por lá, senão o aviso só chega com o site aberto.':''}${db&&CONF.vapid?' <button class="chip" data-a="testpush" style="margin-left:6px">Testar aviso no celular</button>':''}${'Notification' in window&&!notifOk?' <button class="chip" data-a="notif" style="margin-left:6px">Ativar avisos e testar o som</button>':''}</p><div id="track" style="margin-top:12px">${track()}</div></section>
 ${n?`<button class="fab" data-a="tobag">Ver sacola · ${n} ${n>1?'itens':'item'} · ${brl(tot)}</button>`:''}`}
function track(){const mine=S.orders.filter(o=>S.mine.includes(o.n)).reverse();
 if(!mine.length)return'<p class="note">Quando você fizer um pedido, ele aparece aqui e muda de status sozinho quando a cozinha atualizar.</p>';
 return`<div class="track">${mine.map(o=>`<div class="tk"><div class="who">${esc(o.nome)}<small>#${o.n}</small></div><div class="meta">${esc(o.slot)}</div>
  <div class="note">${o.itens.map(i=>`${i.q}× ${esc(i.n)}`).join(', ')}</div>
  <div class="st">${STL[o.st]}</div><div class="steps">${STS.map((s,i)=>`<i class="${i<=STS.indexOf(o.st)?'on':''}"></i>`).join('')}</div></div>`).join('')}</div>`}

function qr(){let r='',x=97531;for(let i=0;i<25;i++)for(let j=0;j<25;j++){x=(x*1103515245+12345)%2147483648;const f=(i<8&&j<8)||(i<8&&j>16)||(i>16&&j<8);if(!f&&x%3===0)r+=`<rect x="${j}" y="${i}" width="1" height="1"/>`}
 const fp=(a,b)=>`<rect x="${b}" y="${a}" width="7" height="7"/><rect x="${b+1}" y="${a+1}" width="5" height="5" fill="#fff"/><rect x="${b+2}" y="${a+2}" width="3" height="3"/>`;
 return`<svg viewBox="-2 -2 29 29" width="190" height="190" style="background:#fff;border-radius:12px" aria-label="QR code de demonstração"><g fill="${N}">${r}${fp(0,0)}${fp(0,18)}${fp(18,0)}</g></svg>`}
function modal(html){$('#box').innerHTML=html;$('#modal').hidden=false;const b=$('#box button');b&&b.focus()}
function closeModal(){$('#modal').hidden=true;opt=null}
function optBox(){const m=item(opt.id),p=m.preco+opt.adds.reduce((a,k)=>a+ADDS.find(x=>x[0]===k)[2],0);
 modal(`<div class="ic" style="margin:0 auto 8px;width:64px;height:64px">${icon(m.ic,48)}</div><h2>${m.nome}</h2>${m.ad?'<p class="note">Escolha os adicionais (opcional)</p>':''}
 ${(m.ad?ADDS:[]).map(([k,n,v])=>`<button class="tg" data-a="tg" data-v="${k}" aria-pressed="${opt.adds.includes(k)}"><span>${opt.adds.includes(k)?'✓ ':''}${n}</span><span>+ ${brl(v)}</span></button>`).join('')}
 ${precisaHora(opt.id)?`<p style="margin:18px 0 6px;font-weight:600">Para qual horário?</p><div class="wrap" style="justify-content:center">${slotsHoje().map(s=>{const f=fechado(s),lim=isLim(opt.id),r=f?0:lim?resta(s,opt.id)-inCart(carts[opt.m],opt.id):1,ok=r>0;return`<button class="chip" data-a="oslot" data-v="${s}" aria-pressed="${s===opt.slot}" ${ok?'':'disabled'}>${s}${f||lim?` <small style="font-weight:500;opacity:.8">· ${f?'encerrado':ok?(r===1?'1 vaga':r+' vagas'):'lotado'}</small>`:''}</button>`}).join('')}</div><p class="note" style="margin:6px 0 0">Horários lotados ou encerrados ficam bloqueados. O pedido todo é retirado no horário escolhido.</p>`:''}
 ${opt.err?`<p class="err" role="alert">${esc(opt.err)}</p>`:''}
 <button class="go" data-a="optok">Adicionar · ${brl(p)}</button><button class="ghost" data-a="close">Cancelar</button>`)}
function payBox(tot,mode){const p=mode==='totem'?kpag:form.pag;
 const body=p==='Pix'?`<p>Escaneie no app do banco ou copie o código.</p>${qr()}<div class="code">00020126580014BR.GOV.BCB.PIX0136demo-cantina-alere-${S.seq+1}5204000053039865406${tot.toFixed(2)}</div><p class="note">QR de demonstração, não pague.</p>`
 :p==='Cartão'?(mode==='totem'?'<p>Aproxime ou insira o cartão na maquininha ao lado do totem.</p>':'<p>Na versão real, aqui abre o checkout seguro do intermediador de pagamento (crédito ou débito).</p>')
 :`<p>Debitar <b>${brl(tot)}</b> do crédito da cantina. Saldo atual: ${brl(S.saldo)}.</p>`;
 modal(`<h2>Pagamento · ${brl(tot)}</h2>${body}<button class="go" data-a="ok" data-m="${mode}">Simular pagamento aprovado</button><button class="ghost" data-a="close">Cancelar</button>`)}
function place(mode){const c=carts[mode],tot=sum(c),n=db?proxN():++S.seq,t=mode==='totem';
 const tl=t&&cartHora(c);const o={n,nome:(t?kname:form.nome).trim(),turma:t?'':form.turma,slot:t?(tl?kslot:'Agora (totem)'):form.slot,vaga:t?(tl?kslot:vagaAgora()):form.slot,itens:Object.values(c).map(l=>({n:lname(l),q:l.q,p:unit(l)})),obs:t?'':form.obs.trim(),total:tot,pag:t?kpag:form.pag,origem:t?'Totem':paisMode?'Pais':'App',resp:!t&&paisMode?(form.resp||'').trim():'',st:'novo',t:Date.now()};
 Object.values(c).forEach(l=>{if(estOf(l.id)!==null)S.est[l.id]=Math.max(0,S.est[l.id]-l.q)});if(o.pag==='Crédito')S.saldo-=tot;S.orders.push(o);if(!t){S.mine.push(n);form.obs=''}carts[mode]={};save();return o}

function totem(){let inner;const c=carts.totem,tot=sum(c),n=count(c);
 if(!aberto())inner=`<div class="ksplash"><div><span class="badge big-badge"><img src="${window.LOGO}" alt="Cantina Alere"></span><h1>Cantina fechada</h1><p style="color:var(--goldl);font:italic 500 22px var(--serif)">Seg a sex 07h–17h · sáb 08h–10h</p></div></div>`;
 else if(kstep==='splash')inner=`<button class="ksplash" data-a="kstart"><div><span class="badge big-badge"><img src="${window.LOGO}" alt="Cantina Alere"></span><h1>Bateu a fome?</h1><p style="color:var(--goldl);margin:6px 0 0;font:italic 500 22px var(--serif)">Sabor, cuidado e qualidade.</p><span class="cta">Toque para pedir</span></div></button>`;
 else if(kstep==='menu')inner=`<div class="khead"><h2>O que vai ser hoje?</h2></div><div class="kbody"><div class="cats">${CATS.map(k=>`<button class="chip" data-a="kcat" data-v="${k}" aria-pressed="${k===kcat}">${k}</button>`).join('')}</div>
  <div class="kgrid">${MENU.filter(m=>(kcat==='Todos'||m.cat===kcat)&&!isOff(m.id)).map(m=>`<div class="kcard" aria-pressed="${inCart(c,m.id)>0}"><div class="ic" style="width:64px;height:64px">${icon(m.ic,48)}</div><div class="n">${m.nome}</div><div class="price">${brl(m.preco)}</div>${ctl('totem',m)}</div>`).join('')}</div></div>
  <div class="kbar"><button class="ghost" style="margin:0" data-a="kcancel">Cancelar</button><button class="go" style="margin:0" data-a="kreview" ${n?'':'disabled'}>Pagar · ${brl(tot)}</button></div>`;
 else if(kstep==='pay')inner=`<div class="khead"><h2>Confira seu pedido</h2></div><div class="kbody">${bagLines(c,"totem")}
  <div class="total"><span>Total</span><span>${brl(tot)}</span></div>${cartHora(c)&&kslot?`<p class="obs" style="margin:0 0 8px">Retirada no intervalo das <b>${kslot}</b></p>`:''}<label for="kname">Seu nome, para chamarmos no balcão</label><input id="kname" data-f="kname" value="${esc(kname)}">
  ${err?`<p class="err" role="alert">${esc(err)}</p>`:''}<div class="kpay"><button data-a="kpay" data-v="Pix">Pagar com Pix</button><button data-a="kpay" data-v="Cartão">Cartão na maquininha</button></div></div>
  <div class="kbar"><button class="ghost" style="margin:0" data-a="kback">Voltar ao cardápio</button></div>`;
 else inner=`<div class="ksplash"><div class="pop"><h2 style="color:var(--goldl)">Pedido confirmado!</h2><p style="font:600 34px/1.1 var(--serif);margin:14px 0 0">${esc(kdone.nome)}</p><p>Sua senha</p><div class="big" style="color:var(--goldl)">${kdone.n}</div><p>${kdone.slot&&kdone.slot!=='Agora (totem)'?`Retire no intervalo das <b>${kdone.slot}</b>. `:''}Quando seu nome aparecer no painel, é só retirar no balcão.</p><button class="cta" data-a="kcancel">Novo pedido</button></div></div>`;
 return`<div class="kwrap"><div class="kiosk">${inner}</div>${TELA?'':'<p class="note" style="margin-top:12px">Simulação do totem: em produção roda em tela cheia num tablet ou monitor touch.</p>'}</div>`}

let somOn=false,lembrete=true,actx=null,alerta='',alertaT=0;
const keys=()=>new Set([...S.orders.map(o=>'o'+o.n),...S.vales.map(v=>'v'+v.n)]);
let vistos=keys();
function tom(f,t0,d,vol){const o=actx.createOscillator(),g=actx.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g).connect(actx.destination);o.start(t0);o.stop(t0+d+0.05)}
const stMine={};S.orders.forEach(o=>{if(S.mine.includes(o.n))stMine[o.n]=o.st});
let notifOk='Notification' in window&&Notification.permission==='granted';
function prepararSom(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){}}
function avisarPronto(o){const t=$('#toast');t.innerHTML=`<div><b>Seu pedido está pronto!</b><span>${esc(o.nome.split(' ')[0])}, retire o pedido #${o.n} no balcão${o.slot&&o.slot!==BALCAO&&o.slot!=='Agora (totem)'?' ('+esc(o.slot)+')':''}.</span></div><button data-a="toastok">Ok</button>`;t.hidden=false;
 chime(true,true);try{navigator.vibrate&&navigator.vibrate([300,150,300,150,500])}catch(e){}
 try{if(notifOk&&document.hidden)new Notification('Cantina Alere: pedido pronto!',{body:`Pedido #${o.n} pronto para retirar no balcão.`})}catch(e){}
 const t0=document.title;let i=0;const iv=setInterval(()=>{document.title=i++%2?t0:'(!) Pedido pronto';if(i>11){clearInterval(iv);document.title=t0}},700)}
function checarMeus(){S.orders.forEach(o=>{if(!S.mine.includes(o.n))return;if(o.st==='pronto'&&stMine[o.n]!=='pronto')avisarPronto(o);stMine[o.n]=o.st})}
function chime(forte=true,forcar=false){if((!somOn&&!forcar)||!actx)return;try{const t=actx.currentTime+0.02,v=forte?0.5:0.22;tom(988,t,0.6,v);tom(1319,t+0.18,0.9,v);if(forte){tom(988,t+0.75,0.6,v);tom(1319,t+0.93,0.9,v)}}catch(e){}}
function avisar(txt){alerta=txt;clearTimeout(alertaT);alertaT=setTimeout(()=>{alerta='';if(route()==='cozinha')render()},12000);chime(true);let i=0;const t0=document.title;const iv=setInterval(()=>{document.title=i++%2?t0:'(!) '+txt;if(i>9){clearInterval(iv);document.title=t0}},800)}
let abAntes=null;setInterval(()=>{const x=aberto();if(abAntes!==null&&x!==abAntes&&!document.activeElement?.matches('input,select,textarea'))render();abAntes=x},30000);
setInterval(()=>{if(somOn&&lembrete&&route()==='cozinha'&&S.orders.some(o=>o.st==='novo'))chime(false)},30000);
function pais(){if(!aberto())return fechadaHTML('Pagamentos fechados agora');const v=vf.valor==='outro'?(parseFloat(String(vf.outro).replace(',','.'))||0):vf.valor;
 return`<section class="hero"><h1>Pague o lanche do seu filho por aqui</h1><p>Sem mandar dinheiro na mochila e sem Pix para conferir no balcão. Deixe um valor ou escolha o lanche: quando ele chegar à cantina, o nome dele e o que foi pago já estão lá.</p></section>
 <section class="band"><div class="two" style="align-items:start">
 <div class="panel"><h2>Deixar um valor</h2><p class="note">O aluno escolhe o que quiser no balcão, até esse valor.</p>
 <label for="vnome">Nome do aluno</label><input id="vnome" data-v="nome" value="${esc(vf.nome)}">
 <label for="vturma">Turma</label><select id="vturma" data-v="turma"><option value="">Escolha</option>${TURMAS.map(t=>`<option ${t===vf.turma?'selected':''}>${t}</option>`).join('')}</select>
 <label for="vresp">Seu nome (responsável)</label><input id="vresp" data-v="resp" value="${esc(vf.resp)}" placeholder="Ex.: Ana, mãe da Maria">
 <label>Valor</label><div class="wrap">${[10,15,20,25].map(x=>`<button class="chip" data-a="vval" data-v="${x}" aria-pressed="${vf.valor===x}">${brl(x)}</button>`).join('')}<button class="chip" data-a="vval" data-v="outro" aria-pressed="${vf.valor==='outro'}">Outro</button></div>
 ${vf.valor==='outro'?`<input id="vout" data-v="outro" inputmode="decimal" placeholder="R$" value="${esc(vf.outro)}" style="margin-top:8px;max-width:160px">`:''}
 <label for="vobs">Recado para a cantina (opcional)</label><input id="vobs" data-v="obs" value="${esc(vf.obs)}" placeholder="Ex.: sem refrigerante">
 ${verr?`<p class="err" role="alert">${esc(verr)}</p>`:''}
 <button class="go" data-a="vpay">Pagar ${brl(v)} com Pix</button></div>
 <div class="panel"><h2>Escolher o lanche</h2><p class="note">Você monta o pedido pelo cardápio e escolhe o horário de retirada. O lanche fica pronto e separado com o nome do seu filho.</p>
 <button class="go" data-a="paisitens">Abrir o cardápio</button>
 <p class="note" style="margin-top:18px">Nos dois casos, aparece para a cantina: nome do aluno, turma, quem pagou e o que foi pago.</p></div>
 </div></section>`}
function cozinha(){const bq=busca.trim().toLowerCase(),mt=o=>!bq||o.nome.toLowerCase().includes(bq);const act=S.orders.filter(o=>o.st!=='entregue');
 const vs=S.vales.filter(v=>!v.usado&&mt(v)),po=S.orders.filter(o=>o.origem==='Pais'&&o.st!=='entregue'&&mt(o));
 const bySlot={};act.filter(o=>o.st!=='pronto').forEach(o=>{const m=bySlot[o.slot]=bySlot[o.slot]||{};o.itens.forEach(i=>m[i.n]=(m[i.n]||0)+i.q)});
 const oc=o=>`<div class="oc ${o.st}"><div class="who">${esc(o.nome)}${o.turma?`<small>${esc(o.turma)}</small>`:''}</div>
  <div class="meta">#${o.n} · ${esc(o.slot)} · ${o.origem==='Pais'?'':o.origem+' · '}${hm(o.t)} · pago</div>${o.origem==='Pais'?`<div class="obs" style="margin:4px 0">Pago pelos pais${o.resp?' · '+esc(o.resp):''}</div>`:''}
  <ul>${o.itens.map(i=>`<li>${i.q}× ${esc(i.n)}</li>`).join('')}</ul>${o.obs?`<div class="obs">Obs.: ${esc(o.obs)}</div>`:''}
  <button class="adv" data-a="adv" data-n="${o.n}">${o.st==='novo'?'Começar preparo':o.st==='preparando'?'Marcar como pronto':'Entregue ao aluno'}</button></div>`;
 return`<section class="band"><div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:center"><h1>Painel da cozinha</h1>
 <div class="som">${somOn?`<button class="chip" data-a="somtest">Som ligado · testar</button><label class="lemb"><input type="checkbox" data-a="lemb" ${lembrete?'checked':''}> Repetir a cada 30 s enquanto houver pedido novo</label><button class="chip" data-a="somoff">Desligar som</button>`:`<button class="go" style="width:auto;margin:0;padding:0 24px" data-a="somon">Ativar som de pedido novo</button>`}</div></div>
 ${alerta?`<div class="alerta pop" role="status">${esc(alerta)}</div>`:''}
 <p class="note">Atualiza sozinho e toca um aviso quando chega pedido novo ou pagamento dos pais. Nesta demonstração, abra o app do aluno ou a área dos pais em outra aba do mesmo navegador. Os primeiros pedidos são exemplos.</p>
 <div class="kpis"><div class="kpi"><b>${act.filter(o=>o.st==='novo').length}</b>novos</div><div class="kpi"><b>${act.filter(o=>o.st==='preparando').length}</b>em preparo</div><div class="kpi"><b>${act.filter(o=>o.st==='pronto').length}</b>prontos</div><div class="kpi"><b>${S.orders.filter(o=>o.st==='entregue').length}</b>entregues</div></div>
 <div class="panel" style="margin-bottom:22px;border-top:3px solid var(--gold)"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:end"><div><h2>Pagos pelos pais</h2><p class="note" style="margin:4px 0 0">O aluno chegou dizendo que os pais pagaram? Digite o nome dele.</p></div><input id="busca" placeholder="Buscar aluno pelo nome" value="${esc(busca)}" style="max-width:300px;font-size:18px"></div>
 <div class="pais">${vs.map(v=>`<div class="pv"><div><div class="who">${esc(v.nome)}${v.turma?`<small>${esc(v.turma)}</small>`:''}</div><div class="meta">Valor deixado por ${esc(v.resp||'responsável')} · ${hm(v.t)}${v.obs?' · '+esc(v.obs):''}</div></div><div class="pvr"><b class="big2">${brl(v.valor)}</b><button class="adv" data-a="vuse" data-v="${v.n}">Entregue ao aluno</button></div></div>`).join('')}
 ${po.map(o=>`<div class="pv"><div><div class="who">${esc(o.nome)}${o.turma?`<small>${esc(o.turma)}</small>`:''}</div><div class="meta">Lanche escolhido por ${esc(o.resp||'responsável')} · retirar ${esc(o.slot)} · ${STL[o.st]}</div><div>${o.itens.map(i=>`${i.q}× ${esc(i.n)}`).join(', ')}</div></div><div class="pvr"><b class="big2">${brl(o.total)}</b></div></div>`).join('')}
 ${!vs.length&&!po.length?`<p class="note">${bq?'Nada pago pelos pais para esse nome hoje.':'Nenhum pagamento dos pais pendente.'}</p>`:''}</div></div>
 <h2 style="margin-bottom:10px">Cuscuz e tapioca por horário</h2>
 <div class="panel" style="margin-bottom:22px;overflow-x:auto"><table><thead><tr><th>Horário</th><th class="n">Cuscuz</th><th class="n">Tapioca</th></tr></thead><tbody>${slotsHoje().map(s=>{const u=usado(s,CUS),t=usado(s,TAP),cu=u>=S.lim,ct=t>=S.limT;return`<tr><td>${s}</td><td class="n" style="${cu?'color:var(--red);font-weight:600':''}">${u}/${S.lim}${cu?' · cheio':''}</td><td class="n" style="${ct?'color:var(--red);font-weight:600':''}">${t}/${S.limT}${ct?' · cheio':''}</td></tr>`}).join('')}</tbody></table></div>
 <h2 style="margin-bottom:10px">O que preparar, por horário</h2>
 <div class="prod">${Object.keys(bySlot).length?Object.entries(bySlot).map(([s,m])=>`<div><b>${esc(s)}</b><ul>${Object.entries(m).map(([k,q])=>`<li>${q}× ${esc(k)}</li>`).join('')}</ul></div>`).join(''):'<p class="note">Tudo em dia.</p>'}</div>
 <div class="cols">${['novo','preparando','pronto'].map(s=>`<div class="col"><h2>${{novo:'Novos',preparando:'Preparando',pronto:'Prontos'}[s]}</h2>${act.filter(o=>o.st===s&&mt(o)).map(oc).join('')||'<p class="note">Nenhum pedido.</p>'}</div>`).join('')}</div></section>
 <section class="band"><h2>Cardápio de hoje</h2><p class="note">Toque para marcar como esgotado; some na hora do app e do totem.</p>
 <div class="menuadm">${MENU.map(m=>`<button data-a="off" data-id="${m.id}"><span>${m.nome}</span>${S.off.includes(m.id)?'<b class="o">Esgotado</b>':semEst(m.id)?'<b class="o">Sem estoque</b>':'<b class="y">Disponível</b>'}</button>`).join('')}</div></section>`}

function painel(){const pr=S.orders.filter(o=>o.st==='pronto').slice(-6).reverse(),pp=S.orders.filter(o=>o.st==='preparando'||o.st==='novo');
 return`<section class="tv"><div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap"><span class="badge"><img src="${window.LOGO}" alt="Cantina Alere" style="height:96px;display:block"></span><h1>Pedidos prontos</h1></div><div class="tvg"><div>${pr.map(o=>`<div class="tvr pop"><b>${esc(o.nome)}</b><span>Senha ${o.n}${o.turma?' · '+esc(o.turma):''}</span></div>`).join('')||'<p style="font-size:20px;color:#cfd7ea">Nenhum pedido pronto agora.</p>'}</div>
 <div><h2 style="color:#fff">Preparando</h2>${pp.map(o=>`<div class="tvp">${esc(o.nome)} · ${o.n}</div>`).join('')||'<p style="color:#cfd7ea">—</p>'}</div></div>
 <p class="note" style="color:#aab4cc;margin-top:24px">Para uma TV perto do balcão: chama o aluno pelo nome quando a cozinha marca “pronto”.</p></section>`}

function dono(){if(!owner)return`<div class="band"><form class="lock" id="pinf"><h2>Área do dono</h2><p class="note">Vendas e faturamento ficam só aqui.${db?'':' Na demonstração, a senha é 1234.'}</p>
 ${db?`<label for="email">E-mail</label><input id="email" data-f="email" type="email" autocomplete="username" value="${esc(email)}">`:''}
 <label for="pin">Senha</label><input id="pin" data-f="pin" type="password" ${db?'autocomplete="current-password"':'inputmode="numeric" autocomplete="off"'} value="">
 ${pinErr?`<p class="err" role="alert">${pinErr}</p>`:''}<button class="go" type="submit" ${entrando?'disabled':''}>${entrando?'Entrando…':'Entrar'}</button></form></div>`;
 const os=S.orders,vt=S.vales.filter(v=>diaDe(v.t)===DIA()).reduce((a,v)=>a+v.valor,0),tot=os.reduce((a,o)=>a+o.total,0)+vt,tm=os.length?(tot-vt)/os.length:0;
 const grp=f=>{const g={};os.forEach(o=>{const k=f(o);g[k]=(g[k]||0)+o.total});return Object.entries(g).sort((a,b)=>b[1]-a[1])};
 const it={};os.forEach(o=>o.itens.forEach(i=>{const k=i.n.split(' + ')[0];it[k]=it[k]||{q:0,v:0};it[k].q+=i.q;it[k].v+=i.q*i.p}));
 const top=Object.entries(it).sort((a,b)=>b[1].v-a[1].v).slice(0,6),mx=top.length?top[0][1].v:1;
 const bars=(arr,max)=>`<div class="bars">${arr.map(([k,v])=>`<div><span>${esc(k)}</span><i style="width:${Math.max(4,v/max*100)}%"></i><span class="price">${brl(v)}</span></div>`).join('')}</div>`;
 const pg=grp(o=>o.pag),og=grp(o=>o.origem);
 return`<section class="band"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center"><h1>Vendas de hoje</h1><button class="chip" data-a="lock">Sair da área do dono</button></div>
 <div class="kpis"><div class="kpi"><b>${brl(tot)}</b>vendido hoje</div><div class="kpi"><b>${os.length}</b>pedidos</div><div class="kpi"><b>${brl(tm)}</b>ticket médio</div><div class="kpi"><b>${brl(vt+os.filter(o=>o.origem==='Pais').reduce((a,o)=>a+o.total,0))}</b>pago pelos pais</div><div class="kpi"><b>${brl(S.saldo)}</b>saldo de crédito (aluno demo)</div></div>
 <div class="two"><div class="panel"><h2>Mais vendidos</h2>${bars(top.map(([k,v])=>[k+' ('+v.q+')',v.v]),mx)}</div>
 <div class="panel"><h2>Por forma de pagamento</h2>${bars(pg,pg[0]?pg[0][1]:1)}<h2 style="margin-top:16px">App × totem</h2>${bars(og,og[0]?og[0][1]:1)}</div></div>
 <div class="panel" style="margin-top:20px"><h2>Todos os pedidos</h2><div class="scroll"><table><thead><tr><th>#</th><th>Aluno</th><th>Hora</th><th>Pagamento</th><th class="n">Valor</th></tr></thead>
 <tbody>${os.slice().reverse().map(o=>`<tr><td>${o.n}</td><td>${esc(o.nome)}${o.turma?' · '+esc(o.turma):''}</td><td>${hm(o.t)}</td><td>${o.pag}</td><td class="n">${brl(o.total)}</td></tr>`).join('')}</tbody></table></div></div>
 <div class="panel" style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><div><h2>Horário de pedidos</h2><p class="note" style="margin:4px 0 0">De ${HTXT}. Fora desse horário o app, a área dos pais e o totem mostram "fechado". ${aberto()?'Agora: <b>aberto</b>.':'Agora: <b>fechado</b>.'}</p></div>
 <label class="lemb"><input type="checkbox" data-a="teste" ${S.teste?'checked':''}> Modo teste: ignorar o horário (para testar à noite)</label></div>
 <div class="panel" style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between"><div><h2>Limites por horário</h2><p class="note" style="margin:4px 0 0">Quando um horário enche, ele some para aquele item no app e no totem. Os pedidos para cada intervalo fecham alguns minutos antes dele (0 = fecha na hora do intervalo).</p></div>
 <div style="display:flex;gap:24px;flex-wrap:wrap">${[['Cuscuz','lim',S.lim],['Tapioca','limt',S.limT],['Fecha (min antes)','corte',corte()]].map(([n,a,v])=>`<div style="text-align:center"><div class="note">${n}</div><div class="qty"><button data-a="${a}" data-v="-1" aria-label="Diminuir limite de ${n}">−</button><b style="font:600 28px var(--serif);min-width:40px">${v}</b><button data-a="${a}" data-v="1" aria-label="Aumentar limite de ${n}">+</button></div></div>`).join('')}</div></div>
 <div class="panel" style="margin-top:20px" id="estoque"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:end"><div><h2>Estoque</h2><p class="note" style="margin:4px 0 0">Digite quantas unidades tem de cada produto. Cada venda no app ou no totem desconta sozinha, e quando chega a zero o produto some do cardápio. Deixe em branco para não controlar.</p></div>
 <input id="estq" data-est-q placeholder="Buscar produto" value="${esc(estQ)}" style="max-width:240px"></div>
 ${(()=>{const low=MENU.filter(m=>estOf(m.id)!==null&&estOf(m.id)<=3);return low.length?`<p class="obs" style="margin:12px 0 0">Acabando: ${low.map(m=>`${m.nome} (${estOf(m.id)})`).join(' · ')}</p>`:''})()}
 ${CAT.map(([cn])=>{const its=MENU.filter(m=>m.cat===cn&&(!estQ||m.nome.toLowerCase().includes(estQ.toLowerCase())));return its.length?`<h3 style="margin:18px 0 8px;font-family:var(--serif);font-size:20px">${cn}</h3><div class="estg">${its.map(m=>{const e=estOf(m.id);return`<div class="estr ${e!==null&&e<=3?'low':''}"><span>${m.nome}</span><div class="qty"><button data-a="est" data-id="${m.id}" data-v="-1" aria-label="Menos ${m.nome}">−</button><input type="number" min="0" inputmode="numeric" data-est="${m.id}" value="${e===null?'':e}" placeholder="—" aria-label="Estoque de ${m.nome}"><button data-a="est" data-id="${m.id}" data-v="1" aria-label="Mais ${m.nome}">+</button></div></div>`}).join('')}</div>`:''}).join('')}
 </div>
 ${db?'':'<p style="margin-top:20px"><button class="chip" data-a="reset">Recomeçar a demonstração</button></p>'}</section>`}

function render(){const r=route();if(!pronto){$('#app').innerHTML=`<section class="hero"><h1>${syncErr?'Sem conexão':'Carregando…'}</h1><p>${syncErr?'Tentando de novo em alguns segundos. Confira o Wi‑Fi do aparelho.':'Buscando os pedidos de hoje.'}</p></section>`;return}
 document.querySelectorAll('.tabs a').forEach(a=>a.dataset.r===r?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('#app').innerHTML=({pais,totem,cozinha,painel,dono})[r]?.()||aluno();
 if(r==='dono'&&!owner){const p=$('#pin');p&&p.focus()}}

document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,m=b.dataset.m,id=b.dataset.id,v=b.dataset.v;
 if(a==='add'){if(cabe(carts[m],id)){addLine(m,id,[]);err=''}else err=`Só temos ${estOf(id)} ${item(id).nome} no estoque.`}
 else if(a==='rem')addLine(m,id,[],-1);
 else if(a==='opt'){const lv=isLim(id)?livres(id,carts[m]):precisaHora(id)?slotsHoje().filter(s=>!fechado(s)):[],cur=m==='aluno'?form.slot:kslot;opt={m,id,adds:[],slot:lv.includes(cur)?cur:(lv[0]||''),err:''};optBox();return}
 else if(a==='oslot'){opt.slot=v;opt.err='';optBox();return}
 else if(a==='tg'){opt.adds=opt.adds.includes(v)?opt.adds.filter(x=>x!==v):[...opt.adds,v];optBox();return}
 else if(a==='optok'){const lim=precisaHora(opt.id),nm=item(opt.id).nome.toLowerCase();
  if(lim){if(!opt.slot){opt.err='Escolha um horário.';optBox();return}
   const c2={...carts[opt.m],_t:{id:opt.id,adds:[],q:1}};const ex=estoura(c2,opt.slot);
   if(ex){opt.err=`Esse horário não tem vaga para todos os itens limitados da sua sacola. Escolha outro.`;optBox();return}
   if(opt.m==='aluno')form.slot=opt.slot;else kslot=opt.slot}
  if(!cabe(carts[opt.m],opt.id)){opt.err=`Só temos ${estOf(opt.id)} no estoque.`;optBox();return}
  addLine(opt.m,opt.id,opt.adds);err='';closeModal()}
 else if(a==='est'){S.est=S.est||{};const e=estOf(id);S.est[id]=Math.max(0,(e===null?0:e)+ +v);save()}
 else if(a==='lim'){S.lim=Math.max(0,S.lim+ +v);save()}
 else if(a==='corte'){S.corte=Math.max(0,corte()+5*(+v));save()}
 else if(a==='limt'){S.limT=Math.max(0,S.limT+ +v);save()}
 else if(a==="del"){const l=carts[m][b.dataset.k];if(l){l.q--;if(!l.q)delete carts[m][b.dataset.k]}err=""}
 else if(a==="clear")carts.aluno={};
 else if(a==='cat')cat=v;else if(a==='kcat')kcat=v;
 else if(a==='slot')form.slot=v;else if(a==='pag')form.pag=v;
 else if(a==='tobag'){$('#bag').scrollIntoView({behavior:'smooth'});return}
 else if(a==='pay'&&!aberto()){}
 else if(a==='pay'){const c=carts.aluno,tot=sum(c);
  err=!count(c)?'Adicione pelo menos um item.':faltaEst(c)?`${item(faltaEst(c)).nome}: só restam ${estOf(faltaEst(c))} no estoque. Ajuste a sacola.`:(!paisMode&&!form.tipo)?'Diga se você é aluno ou funcionário.':!form.nome.trim()?'Escreva o nome.':(form.tipo==='func'&&!paisMode&&(form.turma=FUNC),!form.turma)?'Escolha a turma.':((semIntervalo()||!cartHora(c))?(form.slot=BALCAO):(form.slot===BALCAO&&(form.slot='')),!form.slot)?'Escolha o horário de retirada.':fechado(form.slot)?'Esse horário já encerrou. Escolha o próximo.':estoura(c,form.slot)?`${form.slot} não tem vaga para todos os ${item(estoura(c,form.slot)).nome.toLowerCase()}s da sacola. Tire um ou escolha outro horário.`:form.pag==='Crédito'&&S.saldo<tot?'Saldo de crédito insuficiente.':'';
  if(!err){payBox(tot,'aluno');return}}
 else if(a==='ok'){prepararSom();if(m!=='totem')ativarPush();closeModal();const o=place(m);stMine[o.n]=o.st;
  if(m==='totem'){kdone=o;kstep='done';clearTimeout(ktimer);ktimer=setTimeout(()=>{if(kstep==='done'){kstep='splash';kname='';route()==='totem'&&render()}},15000)}
  else setTimeout(()=>modal(`<h2>Pedido feito, ${esc(o.nome.split(' ')[0])}!</h2><div class="big">#${o.n}</div><p>${o.slot===BALCAO?'Retire no balcão da cantina quando quiser.':`Retire no intervalo das <b>${esc(o.slot)}</b> no balcão da cantina.`} Acompanhe o status em “Meus pedidos”.</p><button class="go" data-a="close">Entendi</button>`),50)}
 else if(a==='close'){closeModal();return}
 else if(a==='toastok'){$('#toast').hidden=true;return}
 else if(a==='tipo'){form.tipo=v;if(v==='func')form.turma=FUNC;else if(form.turma===FUNC)form.turma=''}
 else if(a==='testpush'){prepararSom();testarPush();return}
 else if(a==='notif'){prepararSom();if(PUSH_OK&&db&&CONF.vapid)ativarPush().then(()=>render());else try{Notification.requestPermission().then(p=>{notifOk=p==='granted';render()}).catch(()=>{})}catch(e){};chime(false,true);return}
 else if(a==='somon'){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();actx.resume();somOn=true;chime(true)}catch(e){alerta='Este aparelho não permitiu tocar som.'}}
 else if(a==='somoff'){somOn=false}
 else if(a==='somtest'){chime(true);return}
 else if(a==='teste'){S.teste=b.checked;save()}
 else if(a==='lemb'){lembrete=b.checked;return}
 else if(a==='vval'){vf.valor=v==='outro'?'outro':+v;verr=''}
 else if(a==='paisitens'){paisMode=true;location.hash='aluno';return}
 else if(a==='vpay'&&!aberto()){}
 else if(a==='vpay'){const val=vf.valor==='outro'?(parseFloat(String(vf.outro).replace(',','.'))||0):vf.valor;
  verr=!vf.nome.trim()?'Escreva o nome do aluno.':!vf.turma?'Escolha a turma.':!(val>0)?'Escolha um valor.':'';
  if(!verr){modal(`<h2>Pix · ${brl(val)}</h2><p>Para ${esc(vf.nome.trim())} · ${esc(vf.turma)}</p>${qr()}<p class="note">QR de demonstração, não pague.</p><button class="go" data-a="vok">Simular pagamento aprovado</button><button class="ghost" data-a="close">Cancelar</button>`);return}}
 else if(a==='vok'){closeModal();const val=vf.valor==='outro'?(parseFloat(String(vf.outro).replace(',','.'))||0):vf.valor;const vv={n:'V'+Date.now().toString(36).slice(-6).toUpperCase(),nome:vf.nome.trim(),turma:vf.turma,resp:vf.resp.trim(),valor:val,obs:vf.obs.trim(),usado:false,t:Date.now()};S.vales.push(vv);save();
  setTimeout(()=>modal(`<h2>Pago!</h2><div class="big" style="font-size:56px">${brl(val)}</div><p>Já aparece para a cantina no nome de <b>${esc(vv.nome)}</b> (${esc(vv.turma)}). É só ele ir ao balcão no intervalo.</p><button class="go" data-a="close">Entendi</button>`),50);vf={nome:'',turma:'',resp:vf.resp,valor:15,outro:'',obs:''}}
 else if(a==='vuse'){const x=S.vales.find(y=>y.n===v);if(x){x.usado=true;x.tu=Date.now();save()}}
 else if(a==='kstart'){if(TELA==='totem')try{document.documentElement.requestFullscreen?.()}catch(e){}if(aberto())kstep='menu'}
 else if(a==='kcancel'){carts.totem={};kname='';kslot='';kstep='splash';err=''}
 else if(a==='kreview'){kstep='pay';err=''}else if(a==='kback')kstep='menu';
 else if(a==='kpay'&&!aberto()){kstep='splash';carts.totem={}}
 else if(a==='kpay'){const tl=cartHora(carts.totem);if(tl&&(!kslot||fechado(kslot)||estoura(carts.totem,kslot)))err='O horário escolhido encheu ou encerrou. Volte ao cardápio e escolha outro.';else if(faltaEst(carts.totem))err=`${item(faltaEst(carts.totem)).nome}: só restam ${estOf(faltaEst(carts.totem))}.`;else if(!kname.trim())err='Escreva seu nome para chamarmos você.';else{err='';kpag=v;payBox(sum(carts.totem),'totem');return}}
 else if(a==='adv'){const o=S.orders.find(x=>x.n==b.dataset.n);if(o){o.st=STS[STS.indexOf(o.st)+1]||o.st;save()}}
 else if(a==='off'){S.off=S.off.includes(id)?S.off.filter(x=>x!==id):[...S.off,id];Object.values(carts).forEach(c=>Object.keys(c).forEach(k=>{if(c[k].id===id)delete c[k]}));save()}
 else if(a==='lock'){owner=false;pin='';if(db)db.auth.signOut().catch(()=>{})}
 else if(a==='reset'&&!db){S=seed();S.lim=2;S.limT=2;save()}
 render()});
document.addEventListener('submit',async e=>{if(e.target.id!=='pinf')return;e.preventDefault();
 if(!db){if(pin===PIN){owner=true;pinErr=''}else pinErr='Senha incorreta.';pin='';render();return}
 if(!email.trim()||!pin){pinErr='Digite o e-mail e a senha.';render();return}
 entrando=true;pinErr='';render();
 try{const{error}=await db.auth.signInWithPassword({email:email.trim(),password:pin});if(error)throw error;owner=true}
 catch(x){pinErr=/invalid/i.test(x.message||'')?'E-mail ou senha incorretos.':'Não consegui entrar. Confira a internet e tente de novo.'}
 entrando=false;pin='';render()});
if(db&&route()==='dono')db.auth.getSession().then(({data})=>{if(data&&data.session){owner=true;render()}}).catch(()=>{});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeModal()});
document.addEventListener('input',e=>{if(e.target.id==='busca'){busca=e.target.value;const pos=e.target.selectionStart;render();const q=$('#busca');if(q){q.focus();q.setSelectionRange(pos,pos)}return}
 if(e.target.dataset&&e.target.dataset.v!==undefined&&e.target.closest('.panel')&&route()==='pais'&&e.target.matches('input,select')){vf[e.target.dataset.v]=e.target.value;if(e.target.dataset.v==='outro'){const b=document.querySelector('[data-a=vpay]');const val=parseFloat(String(vf.outro).replace(',','.'))||0;if(b)b.textContent='Pagar '+brl(val)+' com Pix'}return}
 if(e.target.id==='estq'){estQ=e.target.value;const pos=e.target.selectionStart;render();const q=$('#estq');if(q){q.focus();q.setSelectionRange(pos,pos)}return}
 const f=e.target.dataset.f;if(!f)return;if(f==='kname')kname=e.target.value;else if(f==='pin')pin=e.target.value;else if(f==='email')email=e.target.value;else form[f]=e.target.value});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function aoMudar(){checarMeus();{const ks=keys(),novos=[...ks].filter(k=>!vistos.has(k));vistos=ks;if(novos.length&&route()==='cozinha'){const k=novos[novos.length-1],o=k[0]==='o'?S.orders.find(x=>'o'+x.n===k):null,v=k[0]==='v'?S.vales.find(x=>'v'+x.n===k):null;avisar(o?`Pedido novo: ${o.nome}${o.turma?' · '+o.turma:''} (${o.slot})`:v?`Pais pagaram ${brl(v.valor)} para ${v.nome}`:'Pedido novo')}}const r=route();if(r==='aluno'){const t=$('#track');if(t)t.innerHTML=track()}else if(r!=='totem')render()}
window.addEventListener('storage',e=>{if(db||e.key!==K)return;S=load();aoMudar()});
document.addEventListener('change',e=>{const id=e.target.dataset&&e.target.dataset.est;if(!id)return;S.est=S.est||{};const v=e.target.value.trim();if(v==='')delete S.est[id];else S.est[id]=Math.max(0,parseInt(v,10)||0);save();setTimeout(render,0)});
window.addEventListener('hashchange',()=>{if(route()!=='aluno')paisMode=false;render()});
if(TELA){document.querySelector('.tabs')?.remove();document.body.classList.add('tela-'+TELA)}
render();iniciar();
}

}
