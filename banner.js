(function(){
var host=document.querySelector('.banner');if(!host)return;
var IMG=/^(uploads\/[\w.\-]+|https:\/\/[^\s"'()<>]+)$/,LK=/^(https?:\/\/[^\s"'<>]+|[\w\-.\/]+\.html(#[\w-]*)?|#[\w-]+|tel:[+\d\s]+|mailto:[^\s"'<>]+)$/i;
fetch('banner.json',{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(a){
a=(Array.isArray(a)?a:[]).filter(function(x){return x&&typeof x.image==='string'&&IMG.test(x.image)});if(!a.length)return;
var st=document.createElement('style');st.textContent='.bsl{position:relative;width:100%;background:#262626;overflow:hidden;aspect-ratio:16/7;min-height:200px;max-height:82vh}.bs{position:absolute;inset:0;display:block;opacity:0;visibility:hidden;transition:opacity .6s;color:#fff;text-decoration:none}.bs.on{opacity:1;visibility:visible}.bs img{width:100%;height:100%;object-fit:cover;display:block}.bt{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 max(24px,calc((100% - 1072px)/2));background:linear-gradient(90deg,rgba(20,20,20,.78),rgba(20,20,20,.08) 72%)}.bh{font:700 clamp(28px,5vw,58px)/1.15 "Source Serif 4",serif;max-width:14em;margin:0}.bt p{max-width:36em;font-size:clamp(16px,1.8vw,20px);margin:14px 0 0;color:#eee}.bt .btn{align-self:flex-start;margin-top:22px}.bnv{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;font-size:22px;cursor:pointer;z-index:2}.bprev{left:14px}.bnext{right:14px}.bdt{position:absolute;left:0;right:0;bottom:14px;display:flex;justify-content:center;gap:8px;z-index:2}.bdt button{width:12px;height:12px;border-radius:50%;border:0;padding:0;background:rgba(255,255,255,.5);cursor:pointer}.bdt button[aria-current="true"]{background:#ffa44d}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}@media(max-width:700px){.bt p{display:none}.bh{font-size:clamp(18px,6vw,28px)}.bt .btn{margin-top:12px;padding:8px 14px;font-size:14px}.bnv{width:36px;height:36px;font-size:18px}.bprev{left:8px}.bnext{right:8px}.bdt{bottom:8px}.bt{padding:0 56px}}@media(prefers-reduced-motion:reduce){.bs{transition:none}}';
document.head.appendChild(st);
var box=document.createElement('div');box.className='bsl';box.setAttribute('role','region');box.setAttribute('aria-roledescription','carousel');box.setAttribute('aria-label','Banner');
var h1=host.querySelector('h1'),t1=document.createElement('h1');t1.className='sr';t1.textContent=h1?h1.textContent:document.title;box.appendChild(t1);
var sl=[],dots=[],cur=0,timer=null;
a.forEach(function(s,i){var link=typeof s.link==='string'&&LK.test(s.link.trim())?s.link.trim():'',el;
if(link){el=document.createElement('a');el.href=link;if(/^https?:/i.test(link)){el.target='_blank';el.rel='noopener noreferrer'}}else el=document.createElement('div');
el.className='bs'+(i?'':' on');el.setAttribute('aria-label',(i+1)+' trên '+a.length);
var im=document.createElement('img');if(!i)im.onload=function(){var r=im.naturalWidth/im.naturalHeight;if(r>0)box.style.aspectRatio=String(Math.min(3.2,Math.max(1.2,r)))};im.src=s.image;im.alt=s.title||'';if(i)im.loading='lazy';el.appendChild(im);
if(s.title||s.text||s.btn){var bt=document.createElement('div');bt.className='bt';
if(s.title){var h=document.createElement('div');h.className='bh';h.textContent=s.title;bt.appendChild(h)}
if(s.text){var p=document.createElement('p');p.textContent=s.text;bt.appendChild(p)}
if(s.btn){var b=document.createElement('span');b.className='btn g';b.textContent=s.btn;bt.appendChild(b)}
el.appendChild(bt)}
box.appendChild(el);sl.push(el)});
function go(n){cur=(n+sl.length)%sl.length;sl.forEach(function(e,k){e.classList.toggle('on',k===cur);if(e.tagName==='A')e.tabIndex=k===cur?0:-1});dots.forEach(function(d,k){d.setAttribute('aria-current',k===cur)})}
if(sl.length>1){
var pv=document.createElement('button'),nx=document.createElement('button'),dt=document.createElement('div');
pv.type=nx.type='button';pv.className='bnv bprev';nx.className='bnv bnext';pv.textContent='‹';nx.textContent='›';pv.setAttribute('aria-label','Ảnh trước');nx.setAttribute('aria-label','Ảnh sau');
pv.onclick=function(){go(cur-1)};nx.onclick=function(){go(cur+1)};dt.className='bdt';
sl.forEach(function(_,k){var d=document.createElement('button');d.type='button';d.setAttribute('aria-label','Ảnh '+(k+1));d.onclick=function(){go(k)};dt.appendChild(d);dots.push(d)});
box.appendChild(pv);box.appendChild(nx);box.appendChild(dt);
function start(){stop();if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(function(){go(cur+1)},6000)}
function stop(){if(timer){clearInterval(timer);timer=null}}
box.addEventListener('mouseenter',stop);box.addEventListener('mouseleave',start);box.addEventListener('focusin',stop);box.addEventListener('focusout',start);
var x0=null;box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});box.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1))});
start()}
go(0);host.style.display='none';host.parentNode.insertBefore(box,host)}).catch(function(){});
})();
