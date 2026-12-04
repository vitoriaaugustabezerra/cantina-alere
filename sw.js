// Cantina Alere: recebe o aviso de "pedido pronto" mesmo com o site fechado.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'Cantina Alere',{
    body:d.body||'Seu pedido está pronto!',icon:'icone-192.png',badge:'icone-192.png',
    tag:d.tag||'pedido',renotify:true,requireInteraction:true,vibrate:[300,150,300,150,500],data:{url:d.url||'./'}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if('focus' in c)return c.focus()}
    return self.clients.openWindow(e.notification.data.url);
  }));
});
