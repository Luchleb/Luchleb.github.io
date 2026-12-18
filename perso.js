(function(){
var r=document.getElementById('roles');
if(r&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var w=['les réseaux','Linux','la virtualisation','la téléphonie IP','Python'],i=0;setInterval(function(){i=(i+1)%w.length;r.textContent=w[i]},2200)}
var bs=document.querySelectorAll('[data-f]');
bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.toggle('active',x===b)});document.querySelectorAll('[data-c]').forEach(function(c){c.hidden=b.dataset.f!=='all'&&c.dataset.c.indexOf(b.dataset.f)<0})}});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
document.querySelectorAll('.card,.tl-item').forEach(function(c){c.classList.add('reveal');io.observe(c)})}
var nv=document.getElementById('nav'),nl=document.getElementById('navlist'),sl=document.querySelector('#scrollLine span'),tk=0;
function onS(){var m=document.documentElement.scrollHeight-innerHeight;if(sl)sl.style.width=(m>0?scrollY/m*100:0)+'%';if(nv)nv.classList.toggle('scrolled',scrollY>20)}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(function(){tk=0;onS()})},{passive:true});onS();
if(nl){var g=document.createElement('li');g.className='nav-glider';g.setAttribute('aria-hidden','true');nl.appendChild(g);
var ac=nl.querySelector('.active');
var mv=function(a){if(!a||innerWidth<992){g.style.opacity=0;return}g.style.opacity=1;g.style.width=a.offsetWidth+'px';g.style.transform='translateX('+a.parentNode.offsetLeft+'px)'};
g.style.transition='none';mv(ac);requestAnimationFrame(function(){g.style.transition=''});
nl.addEventListener('mouseover',function(e){var a=e.target.closest('.nav-x');if(a)mv(a)});
nl.addEventListener('focusin',function(e){var a=e.target.closest('.nav-x');if(a)mv(a)});
nl.addEventListener('mouseleave',function(){mv(ac)});nl.addEventListener('focusout',function(){mv(ac)});
addEventListener('resize',function(){mv(ac)});addEventListener('load',function(){mv(ac)})}
})();
