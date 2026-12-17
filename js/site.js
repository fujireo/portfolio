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
  var els=document.querySelectorAll('.ph,.photo img,.work .thumb img');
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
// 作品ページの入口：町全体から、この作品の模式図へカメラを寄せる
(function(){
  var intro=document.querySelector('.town-intro'); if(!intro) return;
  var cam=intro.querySelector('.town-cam'),stage=intro.querySelector('.town-stage');
  var focus=intro.getAttribute('data-focus');
  var tileEl=intro.querySelector('.town-tile[data-tile="'+focus+'"]');
  var svgT=tileEl.querySelector('svg.schema');
  tileEl.classList.add('focus');
  var CW=3840,CH=2160;
  function rect(){return [+svgT.getAttribute('x'),+svgT.getAttribute('y'),+svgT.getAttribute('width'),+svgT.getAttribute('height')]}
  function fit(zoom){
    var cw=cam.clientWidth,ch=cam.clientHeight,u=cw/CW;
    if(!zoom){stage.style.transform='translate(0px,'+((ch-CH*u)/2)+'px) scale(1)';return}
    var r=rect(),s=Math.min(cw/(r[2]*u*1.04),ch/(r[3]*u*1.15));
    var tx=cw/2-(r[0]+r[2]/2)*u*s,ty=ch/2-(r[1]+r[3]/2)*u*s;
    stage.style.transform='translate('+tx+'px,'+ty+'px) scale('+s+')';
  }
  var zoomed=false,timer;
  function go(z){zoomed=z;intro.classList.toggle('zoomed',z);fit(z);
    intro.querySelector('.town-replay').textContent=z?'町全体を見る':'作品に寄る'}
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  stage.style.transition='none';fit(false);stage.offsetHeight;stage.style.transition='';
  timer=setTimeout(function(){go(true)},reduce?0:1800);
  intro.querySelector('.town-replay').addEventListener('click',function(){clearTimeout(timer);go(!zoomed)});
  window.addEventListener('resize',function(){stage.style.transition='none';fit(zoomed);stage.offsetHeight;stage.style.transition=''});
})();
// オープニング
(function(){
  var op=document.getElementById('opening'); if(!op) return;
  var hero=document.querySelector('.hero');
  var finished=false;
  function end(){ if(finished) return; finished=true; op.classList.add('done'); document.documentElement.style.overflow='';
    if(hero) hero.classList.add('hero-in'); setTimeout(function(){op.remove()},900); }
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash){ op.remove(); return; }
  document.documentElement.style.overflow='hidden';
  setTimeout(end,3050);
  op.querySelector('.op-skip').addEventListener('click',end);
  op.addEventListener('click',function(e){ if(e.target===op) end(); });
})();
