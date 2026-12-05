(function(){
  var root=document.documentElement;
  var motionOn=root.classList.contains('js');

  // header / to-top
  var hd=document.getElementById('hd'), tt=document.getElementById('toTop');
  function onScroll(){hd.classList.toggle('scrolled',scrollY>10);tt.classList.toggle('show',scrollY>600)}
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // mobile menu
  var mb=document.getElementById('menuBtn'), nav=document.getElementById('gnav');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded',false)})});

  var op=document.getElementById('opening');
  if(!motionOn){ if(op) op.remove(); return; }

  // opening：1文字ずつ濃くなる（参考サイトの冒頭演出）
  var txt='ハグレモノから、ツワモノへ。', ot=document.getElementById('openingText');
  if(ot) ot.innerHTML=[txt.slice(0,8),txt.slice(8)].map(function(ph,k){return '<span class="ph">'+Array.from(ph).map(function(c,j){var i=k*8+j;return '<span class="'+(k?'r':'')+'" style="--i:'+i+'">'+c+'</span>'}).join('')+'</span>'}).join('');
  setTimeout(function(){ root.classList.add('ready'); }, op ? 1700 : 60);
  if(op) setTimeout(function(){ op.remove(); }, 2200);

  // スクロールで表示（リロードで途中から開いても、上にある要素は最初から表示）
  var items=document.querySelectorAll('.rv');
  // 表示し終わったら表示用の指定を外し、ホバー等の本来の動きに戻す
  items.forEach(function(el){
    el.addEventListener('transitionend',function done(e){
      if(e.target===el && e.propertyName==='transform' && el.classList.contains('in')){
        el.classList.remove('rv','in'); el.removeEventListener('transitionend',done);
      }
    });
  });
  function showVisible(){
    var h=innerHeight;
    items.forEach(function(el){ if(el.getBoundingClientRect().top < h*0.92) el.classList.add('in'); });
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    items.forEach(function(el){io.observe(el)});
  }
  showVisible();
  addEventListener('load',showVisible);
  addEventListener('scroll',showVisible,{passive:true});
  // 戻る/進む・キャッシュ復帰時も必ず表示
  addEventListener('pageshow',function(e){ if(e.persisted){ root.classList.add('ready'); if(op) op.remove(); items.forEach(function(el){el.classList.add('in')}); } });
})();
