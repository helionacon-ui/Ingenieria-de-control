/* Buscador en ventana flotante, como en las demás guías: botón 🔍, caja del índice y tecla «/». */
(function(){
  var ov=document.getElementById('gsOv'),inp=document.getElementById('srch');if(!ov||!inp)return;
  var last=null;
  function open(){last=document.activeElement;ov.hidden=false;setTimeout(function(){inp.focus();inp.select();},30);}
  function close(){ov.hidden=true;if(last&&last.focus)try{last.focus();}catch(e){}}
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('.gs-fab,.gs-side')){e.preventDefault();open();return;}
    if(e.target===ov){close();return;}
    if(e.target.closest&&e.target.closest('#srch-out a'))ov.hidden=true;
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&!ov.hidden){close();return;}
    if(e.key==='/'&&ov.hidden&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();open();}
  });
  /* en móvil, la página actual queda a la vista en la fila de chips */
  var cur=document.querySelector('.toc>a.cur');
  if(cur&&matchMedia('(max-width:860px)').matches)try{var t=cur.parentNode;t.scrollLeft=cur.offsetLeft-t.clientWidth/2+cur.offsetWidth/2;}catch(e){}
})();
