(function(){
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){
    b.addEventListener('click',function(){
      var open=n.classList.toggle('open');
      b.setAttribute('aria-expanded',open?'true':'false');
    });
    n.addEventListener('click',function(e){
      if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}
    });
  }
  document.querySelectorAll('.sw').forEach(function(btn){
    btn.addEventListener('click',function(e){
      e.preventDefault();
      var host=btn.closest('[data-gallery]');
      var gid=host?host.getAttribute('data-gallery'):'';
      var scope=gid?document.querySelectorAll('[data-gallery="'+gid+'"]'):[host];
      scope.forEach(function(g){
        if(!g)return;
        var img=g.querySelector('[data-main-img]');
        if(img&&btn.dataset.img){img.src=btn.dataset.img;}
        g.querySelectorAll('.sw').forEach(function(x){x.setAttribute('aria-pressed','false');});
        var lbl=g.querySelector('[data-vname]');
        if(lbl&&btn.dataset.name){lbl.textContent=btn.dataset.name;}
      });
      btn.setAttribute('aria-pressed','true');
    });
  });

  document.querySelectorAll('[data-grid]').forEach(function(grid){
    var step=12;
    var cards=[].slice.call(grid.querySelectorAll('.card'));
    if(cards.length<=step) return;
    grid.classList.add('is-paged');
    var shown=0;
    var btn=document.querySelector('[data-more="'+grid.getAttribute('data-grid')+'"]');
    function reveal(){
      var end=Math.min(shown+step,cards.length);
      for(var i=shown;i<end;i++){cards[i].classList.add('is-shown');}
      shown=end;
      if(btn){
        btn.textContent=shown>=cards.length?'':'شوف المزيد ('+(cards.length-shown)+')';
        if(shown>=cards.length) btn.hidden=true;
      }
    }
    reveal();
    if(btn) btn.addEventListener('click',reveal);
  });
})();
