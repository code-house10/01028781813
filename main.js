(function(){
var WA='201028781813'; // رقم الواتساب: يتغير من هنا
var d=document,$=function(s,r){return (r||d).querySelector(s)},A=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
d.documentElement.classList.add('js');
$('.mb').onclick=function(){var o=$('header').classList.toggle('open');this.setAttribute('aria-expanded',o)};
A('nav.mn a').forEach(function(a){a.addEventListener('click',function(){$('header').classList.remove('open')})});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});A('.rv').forEach(function(x){io.observe(x)});
A('[data-go]').forEach(function(b){b.onclick=function(){var t=$(b.dataset.to),s=t.children[1].offsetLeft-t.children[0].offsetLeft,m=t.scrollWidth-t.clientWidth,p=t.scrollLeft,k=+b.dataset.go,q=p-Math.abs(s)*k;
if(k>0&&-p>=m-8)q=0;if(k<0&&p>=-8)q=-m;t.scrollTo({left:q,behavior:'smooth'})}});
var T=$('#tips')?JSON.parse($('#tips').textContent):[],n=0;function tip(k){n=(n+k+T.length)%T.length;$('#tt').textContent=T[n][0];$('#tn').textContent=T[n][1];$('#ti').src='img/'+T[n][2];$('#tc').textContent=(n+1)+' / '+T.length}
A('[data-tip]').forEach(function(b){b.onclick=function(){tip(+b.dataset.tip)}});
var f=$('form'),r=$('#floor'),o=$('#fo');if(f){function fl(){o.textContent=+r.value?'الدور '+r.value:'أرضي'}r.oninput=fl;fl();
f.onsubmit=function(e){e.preventDefault();var v=function(i){return $('#'+i).value.trim()};
var m='طلب نقل من الموقع\nالاسم: '+v('nm')+'\nالموبايل: '+v('ph')+'\nمن: '+v('fr')+'\nإلى: '+v('to')+'\nالدور: '+o.textContent+'\nنوع النقل: '+v('ty')+'\nالونش: '+v('wi');
var a=d.createElement('a');a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);a.target='_blank';a.rel='noopener';d.body.appendChild(a);a.click();a.remove();(window.dataLayer=window.dataLayer||[]).push({event:'quote_submit'})}}
d.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';if(h.indexOf('tel:')===0)(window.dataLayer=window.dataLayer||[]).push({event:'call_click'})});

var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// خلفية الهيرو: صورة تمسح الأخرى بحافة مائلة
var bg=A('.hero .bg img'),bi=0;if(bg.length>1&&!calm){addEventListener('load',function(){bg.forEach(function(m){if(m.dataset.src)m.src=m.dataset.src});
setInterval(function(){if(d.hidden)return;var o=bg[bi];bi=(bi+1)%bg.length;var c=bg[bi];if(!c.complete)return;bg.forEach(function(m){m.classList.remove('off')});o.classList.remove('on');o.classList.add('off');c.classList.add('on')},5000)})}
// شريط التقدم، ورسم طريق الخطوات والشاحنة تسير عليه
var pg=$('.pg'),st=$('.steps'),mv=$('.mv'),rt=$('.rt'),L=rt?rt.getTotalLength():0,tk=0;if(rt)rt.style.strokeDasharray=L;
function sc(){tk=0;var h=d.documentElement;pg.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,h.scrollHeight-innerHeight))+')';
if(!st)return;var r=st.getBoundingClientRect(),v=innerHeight,small=innerWidth<=960,p=Math.max(0,Math.min(1,(v*.72-r.top)/(r.height*(small?.95:.8))));if(calm)p=1;
if(small){mv.style.left='';mv.style.top=p*92+'%'}else{rt.style.strokeDashoffset=L*(1-p);var q=rt.getPointAtLength(L*p);mv.style.left=q.x/13+'%';mv.style.top=q.y/7.52+'%'}mv.style.opacity=p>0&&(p<1||small)?1:0}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(sc)},{passive:true});addEventListener('resize',sc);sc();
var here=location.pathname.split('/').pop()||'index.html';A('nav.mn a').forEach(function(a){if(a.getAttribute('href')===here)a.classList.add('on')});
})();
