(function(){var dv=[],r=document.documentElement,b=[].slice.call(document.querySelectorAll('.lang button')),v=null,el=document.getElementById('view'),tabs=[].slice.call(document.querySelectorAll('.stage .tabs button'));
function lang(l){r.lang=l;r.setAttribute('data-lang',l);b.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.l===l)});try{localStorage.setItem('emn-lang',l)}catch(e){}v&&v.dims();dv.forEach(function(x){x.draw()})}
b.forEach(function(x){x.addEventListener('click',function(){lang(x.dataset.l)})});lang(r.getAttribute('data-lang'));
function mark(n){tabs.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v===n)})}
try{v=window.CargoViewer(el,{free:function(){mark('')}})}catch(e){v=null}
if(v){el.classList.add('live');window.__v=v;tabs.forEach(function(x){x.addEventListener('click',function(){mark(x.dataset.v);v.go(x.dataset.v)})});document.fonts&&document.fonts.ready.then(function(){v.dims()})}else document.body.classList.add('nogl');
[].forEach.call(document.querySelectorAll('[data-drone]'),function(st){var d=null;try{d=window.DroneViewer(st.querySelector('.view'),st.dataset.drone)}catch(e){}
if(!d){st.style.display='none';return}dv.push(d);var bs=[].slice.call(st.querySelectorAll('.tabs button'));
bs.forEach(function(x){x.addEventListener('click',function(){bs.forEach(function(y){y.setAttribute('aria-pressed',y===x)});d.to(+x.dataset.m)})})});
document.fonts&&document.fonts.ready.then(function(){dv.forEach(function(x){x.draw()})})})();
