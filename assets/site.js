(function(){var b=document.getElementById('bottom-fade'),f=document.getElementById('contact');function u(){b.classList.toggle('hide',f.getBoundingClientRect().top<window.innerHeight)}window.addEventListener('scroll',u,{passive:true});window.addEventListener('resize',u);u();})();
(function(){var t=document.getElementById('cs-track');if(!t)return;var s=t.querySelectorAll('.cs-slide'),p=document.getElementById('cs-prev'),n=document.getElementById('cs-next'),c=document.getElementById('cs-count');
function idx(){var x=t.scrollLeft,b=0,d=1e9;s.forEach(function(e,i){var k=Math.abs(e.offsetLeft-t.offsetLeft-x);if(k<d){d=k;b=i}});return b}
function go(i){i=Math.max(0,Math.min(s.length-1,i));t.scrollTo({left:s[i].offsetLeft-t.offsetLeft})}
function up(){var i=idx();c.textContent=(i+1)+' / '+s.length;var w=document.getElementById('cs-wrap'),e=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;p.disabled=i===0;n.disabled=e;w.classList.toggle('at-start',t.scrollLeft<4);w.classList.toggle('at-end',e)}
p.addEventListener('click',function(){go(idx()-1)});n.addEventListener('click',function(){go(idx()+1)});
t.addEventListener('scroll',function(){window.requestAnimationFrame(up)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});up();})();
(function(){
var ICON_MAIL='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
var ICON_CHECK='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="ck" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');
toast.innerHTML='<span class="toast-icon">'+ICON_CHECK+'</span><span><strong>Email copied</strong><span class="toast-addr"></span></span>';document.body.appendChild(toast);
var tt;function showToast(addr){toast.querySelector('.toast-addr').textContent=addr;toast.classList.remove('show');void toast.offsetWidth;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2600)}
function fallback(t){var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(a);return ok}
document.querySelectorAll('a[href^="mailto:"]').forEach(function(l){var addr=l.getAttribute('href').slice(7).split('?')[0],label=l.textContent.trim(),timer;
l.classList.add('copy-btn');l.title='Click to copy '+addr;
l.innerHTML='<span class="cb-face cb-idle">'+ICON_MAIL+'<span>'+label+'</span></span><span class="cb-face cb-done" aria-hidden="true">'+ICON_CHECK+'<span>Copied</span></span>';
function done(){l.classList.remove('copied');void l.offsetWidth;l.classList.add('copied');showToast(addr);clearTimeout(timer);timer=setTimeout(function(){l.classList.remove('copied')},2200)}
l.addEventListener('click',function(e){e.preventDefault();if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(addr).then(done,function(){fallback(addr)?done():(window.location.href='mailto:'+addr)})}else if(fallback(addr)){done()}else{window.location.href='mailto:'+addr}});});})();
