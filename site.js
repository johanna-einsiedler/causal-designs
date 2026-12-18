document.querySelectorAll('[data-d]').forEach(function(el){var ids=el.getAttribute('data-d').split(' ');
function set(on){document.querySelectorAll('[data-d]').forEach(function(o){var mine=o.getAttribute('data-d').split(' ');
if(ids.some(function(i){return mine.indexOf(i)>=0})){o.classList.toggle('on',on)}})}
el.addEventListener('mouseenter',function(){set(true)});el.addEventListener('mouseleave',function(){set(false)})});
document.querySelectorAll('select.pick').forEach(function(sel){sel.addEventListener('change',function(){
document.querySelectorAll('.pane').forEach(function(p){p.hidden=p.getAttribute('data-i')!==sel.value})})});