(function(){var d=document;
if(location.pathname==='/index.html'&&history.replaceState)history.replaceState(null,'','/'+location.search+location.hash);
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12}):null;
[].forEach.call(d.querySelectorAll('.rev'),function(e,i){e.style.transitionDelay=(i%3)*70+'ms';io?io.observe(e):e.classList.add('in');});
var dr=d.getElementById('drawer');function op(o){dr.classList.toggle('open',o);d.body.style.overflow=o?'hidden':'';}
d.getElementById('burger').onclick=function(){op(true)};d.getElementById('dx').onclick=function(){op(false)};dr.onclick=function(e){if(e.target.closest('a'))op(false)};
[].forEach.call(d.querySelectorAll('[data-interest]'),function(a){a.addEventListener('click',function(){var s=d.getElementById('interest'),v=a.getAttribute('data-interest');if(!s)return;for(var i=0;i<s.options.length;i++){if(s.options[i].value===v||s.options[i].text===v){s.selectedIndex=i;break;}}});});
(function(){var s=d.getElementById('interest');if(!s||!location.search)return;var m=/[?&]interest=([^&]+)/.exec(location.search);if(!m)return;var v=decodeURIComponent(m[1].replace(/\+/g,' '));for(var i=0;i<s.options.length;i++){if(s.options[i].value===v||s.options[i].text===v){s.selectedIndex=i;break;}}})();
// loan calculator
var $=function(i){return d.getElementById(i)},f=function(n){return 'RM '+Math.round(n).toLocaleString('en-US')};
if($('price')){function calc(){var p=+$('price').value,dp=+$('down').value,r=+$('rate').value,y=+$('years').value,down=p*dp/100,loan=p-down,m=r/100/12,n=y*12,pay=m?loan*m/(1-Math.pow(1+m,-n)):loan/n,tot=pay*n,yr=d.documentElement.lang==='ms'?' tahun':' years';
$('o-price').textContent=f(p);$('o-down').textContent=dp+'%';$('o-rate').textContent=r.toFixed(1)+'%';$('o-years').textContent=y+yr;
$('r-month').textContent=f(pay);$('r-loan').textContent=f(loan);$('r-dp').textContent=f(down);$('r-int').textContent=f(tot-loan);$('r-total').textContent=f(tot+down);}
['price','down','rate','years'].forEach(function(i){$(i).addEventListener('input',calc)});calc();window.iqiRecalc=calc;}
})();
