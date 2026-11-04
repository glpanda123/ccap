// Lesson tab: show one domain at a time, driven by the pill bar and #dN / #dN-pM hashes.
(function(){
  var KEY = 'caa-p-domain';
  var blocks = document.querySelectorAll('#tab-lesson .domain-block');
  var pills = document.querySelectorAll('#domainNav .dpill');
  if (!blocks.length) return;

  function show(n){
    n = String(n);
    blocks.forEach(function(b){ b.classList.toggle('show', b.id === 'd' + n); });
    pills.forEach(function(p){ p.classList.toggle('active', p.getAttribute('data-d') === n); });
    try{ localStorage.setItem(KEY, n); }catch(e){}
  }

  function fromHash(){
    var m = location.hash.match(/^#d([1-5])(?:-p\d+)?$/);
    if (!m) return false;
    show(m[1]);
    var el = document.getElementById(location.hash.slice(1));
    if (el) setTimeout(function(){ el.scrollIntoView({block:'start'}); }, 30);
    return true;
  }

  pills.forEach(function(p){
    p.addEventListener('click', function(){
      show(p.getAttribute('data-d'));
      var nav = document.getElementById('domainNav');
      if (nav) nav.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
  window.addEventListener('hashchange', fromHash);

  if (!fromHash()) {
    var saved = '1';
    try{ saved = localStorage.getItem(KEY) || '1'; }catch(e){}
    show(/^[1-5]$/.test(saved) ? saved : '1');
  }
})();
