// 目次の現在地をハイライト
(function(){
  var links=[].slice.call(document.querySelectorAll('.toc a'));
  if(!links.length) return;
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){a.classList.remove('on')});
        var a=links[secs.indexOf(e.target)]; a.classList.add('on');
        if(window.innerWidth<900){a.scrollIntoView({inline:'center',block:'nearest'})}
      }
    });
  },{rootMargin:'-30% 0px -60% 0px'});
  secs.forEach(function(s){s&&io.observe(s)});
})();

// スクロールしたら青い帯のヘッダーを出す（トップのみ）
(function(){
  var h=document.querySelector('.site-head');
  if(!h||document.body.classList.contains('subpage')) return;
  function f(){h.classList.toggle('show',window.scrollY>window.innerHeight*0.6)}
  f();window.addEventListener('scroll',f,{passive:true});
})();
// 写真や図がスクロールで入ってきたら、ぼけからピントが合う
(function(){
  var els=document.querySelectorAll('.ph,figure img,.fig img');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
  els.forEach(function(el){el.classList.add('reveal');io.observe(el)});
})();
// 模式図：見えたら動き出す
(function(){
  var list=document.querySelectorAll('.schema');
  list.forEach(function(svg){
    ['.sg-wall','.sg-nums','.sg-bubbles'].forEach(function(sel){
      var g=svg.querySelector(sel); if(!g) return;
      [].forEach.call(g.children,function(c,i){c.style.setProperty('--i',i)});
    });
  });
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('play');io.unobserve(e.target)}})},{threshold:.3});
  list.forEach(function(s){io.observe(s)});
})();
