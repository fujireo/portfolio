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
