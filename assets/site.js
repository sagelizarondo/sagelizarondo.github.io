(function(){var b=document.getElementById('bottom-fade'),f=document.getElementById('contact');function u(){b.classList.toggle('hide',f.getBoundingClientRect().top<window.innerHeight)}window.addEventListener('scroll',u,{passive:true});window.addEventListener('resize',u);u();})();
(function(){var t=document.getElementById('cs-track');if(!t)return;var s=t.querySelectorAll('.cs-slide'),p=document.getElementById('cs-prev'),n=document.getElementById('cs-next'),c=document.getElementById('cs-count');
function idx(){var x=t.scrollLeft,b=0,d=1e9;s.forEach(function(e,i){var k=Math.abs(e.offsetLeft-t.offsetLeft-x);if(k<d){d=k;b=i}});return b}
function go(i){i=Math.max(0,Math.min(s.length-1,i));t.scrollTo({left:s[i].offsetLeft-t.offsetLeft})}
function up(){var i=idx();c.textContent=(i+1)+' / '+s.length;var w=document.getElementById('cs-wrap'),e=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;p.disabled=i===0;n.disabled=e;w.classList.toggle('at-start',t.scrollLeft<4);w.classList.toggle('at-end',e)}
p.addEventListener('click',function(){go(idx()-1)});n.addEventListener('click',function(){go(idx()+1)});
t.addEventListener('scroll',function(){window.requestAnimationFrame(up)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(idx()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(idx()-1)}});up();})();
