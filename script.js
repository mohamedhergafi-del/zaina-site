(function(){
var Z=window.ZAINA,L=localStorage;
function sg(k){try{return L.getItem(k)}catch(e){return null}}
function ss(k,v){try{L.setItem(k,v)}catch(e){}}
var lang=sg('zaina:lang')||'fr';
var ST={available:{fr:'Disponible',ar:'متوفر'},soon:{fr:'Bientôt disponible',ar:'قريبًا'},prep:{fr:'En préparation',ar:'قيد التحضير'}};
var T={
 discover:{fr:'Découvrir',ar:'اكتشف'},add:{fr:'Ajouter à ma sélection',ar:'أضف إلى اختياراتي'},added:{fr:'✓ Dans ma sélection',ar:'✓ في اختياراتي'},
 unavailable:{fr:'Pas encore disponible',ar:'غير متوفر بعد'},
 sel:{fr:'Ma sélection',ar:'اختياراتي'},empty:{fr:'Aucun service sélectionné pour le moment.',ar:'لم تختر أي خدمة بعد.'},
 remove:{fr:'Retirer',ar:'إزالة'},send:{fr:'Envoyer sur WhatsApp',ar:'إرسال عبر واتساب'},
 name:{fr:'Votre nom',ar:'اسمكم'},date:{fr:'Date de l’événement',ar:'تاريخ المناسبة'},place:{fr:'Lieu / ville',ar:'المكان / المدينة'},
 hint:{fr:'Choisissez vos services, puis envoyez votre sélection : nous préparons votre devis.',ar:'اختاروا الخدمات ثم أرسلوا اختياراتكم لنجهّز لكم عرض السعر.'},
 toast:{fr:'Ajouté à votre sélection',ar:'تمت الإضافة'}
};
function tx(o){return o[lang]||o.fr}
function cart(){try{return JSON.parse(sg('zaina:cart')||'[]')}catch(e){return[]}}
function svc(id){return Z.services.filter(function(s){return s.id===id})[0]}
function saveCart(c){ss('zaina:cart',JSON.stringify(c));render()}
function toast(m){var t=document.querySelector('.toast');t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},1800)}
function wa(msg){return 'https://wa.me/'+Z.whatsapp+'?text='+encodeURIComponent(msg)}
window.zainaAdd=function(id){var s=svc(id);if(!s||s.status!=='available')return;var c=cart();if(c.indexOf(id)<0){c.push(id);saveCart(c);toast(tx(T.toast))}else openCart()};
function openCart(){document.querySelector('.drawer').classList.add('open');document.querySelector('.dim').classList.add('open')}
function closeCart(){document.querySelector('.drawer').classList.remove('open');document.querySelector('.dim').classList.remove('open')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-fr]').forEach(function(e){e.textContent=e.dataset[lang]||e.dataset.fr});
 document.querySelectorAll('[data-ph-fr]').forEach(function(e){e.placeholder=lang==='ar'?e.dataset.phAr:e.dataset.phFr});
 document.querySelectorAll('.lang').forEach(function(b){b.textContent=lang==='ar'?'Français':'العربية'});
 // cards
 var g=document.getElementById('cards');
 if(g){g.innerHTML=Z.services.map(function(s){var on=s.status==='available',inC=cart().indexOf(s.id)>=0;
  return '<article class="card '+(on?'on':'')+'"><div class="ico">'+s.icon+'</div><span class="badge '+s.status+'">'+tx(ST[s.status])+'</span><h3>'+esc(tx(s.name))+'</h3><p>'+esc(tx(s.short))+'</p><div class="row">'+
  (on?'<a class="btn gold" href="'+s.page+'">'+tx(T.discover)+'</a>':'<span class="btn off" aria-disabled="true">'+tx(ST[s.status])+'</span>')+
  (on?'<button class="btn line" onclick="zainaAdd(\''+s.id+'\')">'+tx(inC?T.added:T.add)+'</button>':'')+'</div></article>'}).join('')}
 // service page controls
 document.querySelectorAll('[data-svc]').forEach(function(b){var s=svc(b.dataset.svc),on=s&&s.status==='available';
  if(b.dataset.role==='add'){b.textContent=on?tx(cart().indexOf(s.id)>=0?T.added:T.add):tx(T.unavailable);b.disabled=!on;b.classList.toggle('off',!on);b.onclick=function(){zainaAdd(s.id)}}
  if(b.dataset.role==='notice'){b.style.display=on?'none':'block';b.textContent=s?tx(ST[s.status]):''}});
 // cart
 var c=cart();document.querySelectorAll('.cartbtn b').forEach(function(b){b.textContent=c.length});
 var box=document.getElementById('cartbody');
 box.innerHTML=c.length?c.map(function(id){var s=svc(id);return s?'<div class="it"><span>'+esc(tx(s.name))+'</span><button data-rm="'+id+'">'+tx(T.remove)+'</button></div>':''}).join(''):'<p class="empty">'+tx(T.empty)+'</p>';
 box.querySelectorAll('[data-rm]').forEach(function(b){b.onclick=function(){saveCart(cart().filter(function(x){return x!==b.dataset.rm}))}});
 var f=document.getElementById('cartform');f.style.display=c.length?'flex':'none';
 document.getElementById('cartsend').textContent=tx(T.send);
 document.getElementById('carthint').textContent=tx(T.hint);
 document.getElementById('carttitle').textContent=tx(T.sel);
 document.getElementById('fname').placeholder=tx(T.name);document.getElementById('fdatel').textContent=tx(T.date);document.getElementById('fplace').placeholder=tx(T.place);
}
function init(){
 var d=document.createElement('div');
 d.innerHTML='<div class="dim"></div><aside class="drawer" role="dialog" aria-modal="true"><button class="x" aria-label="Close">×</button><h3 id="carttitle"></h3><p id="carthint" style="color:#cdb99d;font-size:14px"></p><div id="cartbody"></div><form id="cartform" style="display:none;flex-direction:column;gap:10px"><input id="fname" autocomplete="name"><label class="dl" for="fdate" id="fdatel"></label><input id="fdate" type="date"><input id="fplace"><a id="cartsend" class="btn gold" target="_blank" rel="noopener" href="#"></a></form></aside><div class="toast"></div>';
 while(d.firstChild)document.body.appendChild(d.firstChild);
 document.querySelectorAll('.cartbtn').forEach(function(b){b.onclick=openCart});
 var fd=document.getElementById('fdate');fd.min=new Date().toISOString().slice(0,10);
 document.querySelector('.dim').onclick=closeCart;document.querySelector('.drawer .x').onclick=closeCart;
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeCart()});
 document.querySelectorAll('.lang').forEach(function(b){b.onclick=function(){lang=lang==='ar'?'fr':'ar';ss('zaina:lang',lang);render()}});
 var bg=document.querySelector('.burger'),nv=document.querySelector('.nav');
 if(bg){bg.onclick=function(){nv.classList.toggle('open')};nv.querySelectorAll('a').forEach(function(a){a.onclick=function(){nv.classList.remove('open')}})}
 document.getElementById('cartsend').onclick=function(e){
  var c=cart();if(!c.length){e.preventDefault();return}
  var m='Bonjour ZAÏNA Évents 👋\nJe souhaite un devis pour :\n'+c.map(function(id){return '• '+svc(id).name.fr}).join('\n');
  var n=document.getElementById('fname').value.trim(),dt=document.getElementById('fdate').value.split('-').reverse().join('/'),pl=document.getElementById('fplace').value.trim();
  if(n)m+='\n\nNom : '+n;if(dt)m+='\nDate : '+dt;if(pl)m+='\nLieu : '+pl;m+='\n\nMerci !';
  this.href=wa(m)};
 // quote links
 document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa(a.dataset.wa)});
 document.querySelectorAll('.mail').forEach(function(a){a.href='mailto:'+Z.email});
 document.querySelectorAll('.ig').forEach(function(a){a.href=Z.instagram});
 document.querySelectorAll('.fb').forEach(function(a){a.href=Z.facebook});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
 document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
