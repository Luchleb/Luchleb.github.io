(function(){
var r=document.getElementById('roles');
if(r&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var w=['les réseaux','Linux','la virtualisation','la téléphonie IP','Python'],i=0;setInterval(function(){i=(i+1)%w.length;r.textContent=w[i]},2200)}
var bs=document.querySelectorAll('[data-f]');
bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.toggle('active',x===b)});document.querySelectorAll('[data-c]').forEach(function(c){c.hidden=b.dataset.f!=='all'&&c.dataset.c.indexOf(b.dataset.f)<0})}});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
document.querySelectorAll('.card,.tl-item').forEach(function(c){c.classList.add('reveal');io.observe(c)})}
var it=document.getElementById('intro');
if(it){var end=function(){it.classList.add('done');document.documentElement.classList.remove('intro-on')};
it.addEventListener('click',end);
it.addEventListener('animationend',function(e){if(e.animationName==='introOut')end()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')end()})}
})();
