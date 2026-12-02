/* Figuras visuales: flecha L(jω) con márgenes, Bode por asíntotas paso a paso, resonancia y ancho de banda, y conteo de vueltas de Nyquist */
(function(){
var $=function(i){return document.getElementById(i)};
var D=180/Math.PI,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function fx(v,d){if(!isFinite(v))return '∞';var s=(Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>-1)s=s.replace(/\.?0+$/,'');return s.replace('.',',').replace(/^-/,'−')}
var SIG='var(--signal,var(--accent))',PH='var(--phase,#b85a07)',MONO='font-family="ui-monospace,monospace" font-size="11"';
function cmul(a,b){return[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]]}
function cdiv(a,b){var d=b[0]*b[0]+b[1]*b[1];return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]}
/* L(jω) = K / (s^N · Π(s − p_i)), polos reales p_i (negativos = estables) */
function Lw(S,w){var den=[1,0],s=[0,w],i;for(i=0;i<S.N;i++)den=cmul(den,s);for(i=0;i<S.p.length;i++)den=cmul(den,[-S.p[i],w]);return cdiv([S.K,0],den)}
function mag(S,w){var v=Lw(S,w);return Math.hypot(v[0],v[1])}
function phase(S,w){var f=-90*S.N,i;for(i=0;i<S.p.length;i++)f-=S.p[i]<0?Math.atan(w/-S.p[i])*D:180-Math.atan(w/S.p[i])*D;return f}
function bis(f,a,b){var fa=f(a);for(var i=0;i<70;i++){var m=Math.sqrt(a*b),fm=f(m);if((fm>0)===(fa>0)){a=m;fa=fm}else b=m}return Math.sqrt(a*b)}
function logs(a,b,n){var o=[];for(var i=0;i<=n;i++)o.push(Math.pow(10,a+(b-a)*i/n));return o}
function margins(S){var ws=logs(-2,2.5,900),wc=NaN,w180=Infinity,i;
 for(i=1;i<ws.length;i++){if(mag(S,ws[i-1])>=1&&mag(S,ws[i])<1)wc=bis(function(w){return mag(S,w)-1},ws[i-1],ws[i]);if(phase(S,ws[i-1])>-180&&phase(S,ws[i])<=-180&&!isFinite(w180))w180=bis(function(w){return phase(S,w)+180},ws[i-1],ws[i])}
 return{wc:wc,MF:180+phase(S,wc),w180:w180,MG:isFinite(w180)?-20*Math.log10(mag(S,w180)):Infinity,a:isFinite(w180)?mag(S,w180):0}}
function arrow(x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),L=9;return '<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+y2.toFixed(1)+'" stroke="'+col+'" stroke-width="'+(w||2.4)+'"/><path d="M'+x2.toFixed(1)+' '+y2.toFixed(1)+'L'+(x2-L*Math.cos(a-0.4)).toFixed(1)+' '+(y2-L*Math.sin(a-0.4)).toFixed(1)+'L'+(x2-L*Math.cos(a+0.4)).toFixed(1)+' '+(y2-L*Math.sin(a+0.4)).toFixed(1)+'Z" fill="'+col+'"/>'}
function loop(step){var id=null,on=false;return{toggle:function(btn,l1,l2){on=!on;if(btn)btn.textContent=on?l2:l1;if(on){(function f(){if(!on)return;step();id=setTimeout(f,RM?400:60)})()}else clearTimeout(id)},stop:function(btn,l1){on=false;clearTimeout(id);if(btn)btn.textContent=l1},on:function(){return on}}}

/* ============ 1 · La flecha L(jω) y los márgenes ============ */
(function(){if(!$('v1K'))return;var S={N:1,p:[-1,-2],K:2};
 function draw(){S.K=+$('v1K').value;var w=Math.pow(10,+$('v1W').value),m=margins(S),v=Lw(S,w),M=Math.hypot(v[0],v[1]),F=phase(S,w);
  $('v1Ko').textContent=fx(S.K,1);$('v1Wo').textContent=fx(w,2)+' rad/s';
  /* plano complejo */
  var W=330,H=300,x0=-2.4,x1=0.7,y0=-2.0,y1=0.8,X=function(x){return (x-x0)/(x1-x0)*W},Y=function(y){return H-(y-y0)/(y1-y0)*H};
  var s='<svg viewBox="0 0 '+W+' '+H+'" class="plot" role="img" aria-label="Plano complejo con la curva de Nyquist, la circunferencia unidad, el punto −1 y la flecha L(jω)" style="width:100%;height:auto">';
  s+='<line x1="0" y1="'+Y(0)+'" x2="'+W+'" y2="'+Y(0)+'" stroke="var(--muted)"/><line x1="'+X(0)+'" y1="0" x2="'+X(0)+'" y2="'+H+'" stroke="var(--muted)"/>';
  s+='<circle cx="'+X(0)+'" cy="'+Y(0)+'" r="'+(X(1)-X(0))+'" fill="none" stroke="var(--muted)" stroke-dasharray="4 4"/>';
  var pts=logs(-1.2,2,260).map(function(q){var z=Lw(S,q);return X(Math.max(x0-1,z[0])).toFixed(1)+','+Y(Math.max(y0-1,z[1])).toFixed(1)}).join(' ');
  s+='<polyline points="'+pts+'" fill="none" stroke="'+SIG+'" stroke-width="2" opacity=".55"/>';
  if(isFinite(m.wc)){var c=Lw(S,m.wc),a0=Math.atan2(c[1],c[0]);var r=34,ax=X(0)-r,ay=Y(0),bx=X(0)+r*Math.cos(a0),by=Y(0)-r*Math.sin(a0);
   s+='<path d="M'+ax+' '+ay+'A'+r+' '+r+' 0 0 '+(m.MF>0?0:1)+' '+bx.toFixed(1)+' '+by.toFixed(1)+'" fill="none" stroke="var(--good)" stroke-width="3"/><line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(c[0])+'" y2="'+Y(c[1])+'" stroke="var(--good)" stroke-dasharray="3 3"/><circle cx="'+X(c[0])+'" cy="'+Y(c[1])+'" r="4" fill="var(--good)"/><text x="'+(X(0)-r-4)+'" y="'+(Y(0)+(m.MF>0?16:-8))+'" text-anchor="end" fill="var(--good)" '+MONO+'>MF</text>'}
  if(isFinite(m.w180)){s+='<line x1="'+X(-1)+'" y1="'+(Y(0)-7)+'" x2="'+X(-m.a)+'" y2="'+(Y(0)-7)+'" stroke="var(--warn)" stroke-width="3"/><circle cx="'+X(-m.a)+'" cy="'+Y(0)+'" r="4" fill="var(--warn)"/><text x="'+((X(-1)+X(-m.a))/2)+'" y="'+(Y(0)-13)+'" text-anchor="middle" fill="var(--warn)" '+MONO+'>MG</text>'}
  s+='<circle cx="'+X(-1)+'" cy="'+Y(0)+'" r="5" fill="none" stroke="var(--warn)" stroke-width="2"/><text x="'+X(-1)+'" y="'+(Y(0)+18)+'" text-anchor="middle" fill="var(--warn)" '+MONO+'>−1</text>';
  var vx=Math.max(x0,Math.min(x1,v[0])),vy=Math.max(y0,Math.min(y1,v[1]));s+=arrow(X(0),Y(0),X(vx),Y(vy),SIG,2.8)+'<text x="'+(X(vx)+8)+'" y="'+(Y(vy)+14)+'" fill="'+SIG+'" '+MONO+'>L(jω)</text></svg>';
  $('v1Pl').innerHTML=s;
  /* Bode con cursor */
  var Wb=330,Hb=300,L=38,R=8,la=-1.2,lb=1.3,Xb=function(q){return L+(Math.log10(q)-la)/(lb-la)*(Wb-L-R)},Ym=function(d){return 12+(40-d)/90*122},Yp=function(f){return 160+(-80-f)/200*122};
  var b='<svg viewBox="0 0 '+Wb+' '+Hb+'" class="plot" role="img" aria-label="Bode de módulo y fase con la frecuencia actual marcada" style="width:100%;height:auto">';
  b+='<rect x="'+L+'" y="12" width="'+(Wb-L-R)+'" height="122" fill="none" stroke="var(--line)"/><rect x="'+L+'" y="160" width="'+(Wb-L-R)+'" height="122" fill="none" stroke="var(--line)"/>';
  b+='<line x1="'+L+'" y1="'+Ym(0)+'" x2="'+(Wb-R)+'" y2="'+Ym(0)+'" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="'+(L-4)+'" y="'+(Ym(0)+4)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>0 dB</text>';
  b+='<line x1="'+L+'" y1="'+Yp(-180)+'" x2="'+(Wb-R)+'" y2="'+Yp(-180)+'" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="'+(L-4)+'" y="'+(Yp(-180)+4)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>−180°</text>';
  var ws=logs(la,lb,160);
  b+='<polyline fill="none" stroke="'+SIG+'" stroke-width="2.2" points="'+ws.map(function(q){return Xb(q).toFixed(1)+','+Ym(Math.max(-50,Math.min(40,20*Math.log10(mag(S,q))))).toFixed(1)}).join(' ')+'"/>';
  b+='<polyline fill="none" stroke="'+PH+'" stroke-width="2.2" points="'+ws.map(function(q){return Xb(q).toFixed(1)+','+Yp(Math.max(-280,phase(S,q))).toFixed(1)}).join(' ')+'"/>';
  if(isFinite(m.wc)){b+='<line x1="'+Xb(m.wc)+'" y1="'+Yp(-180)+'" x2="'+Xb(m.wc)+'" y2="'+Yp(phase(S,m.wc))+'" stroke="var(--good)" stroke-width="3"/><text x="'+(Xb(m.wc)-5)+'" y="'+(Yp(-180)-6)+'" text-anchor="end" fill="var(--good)" '+MONO+'>MF</text><line x1="'+Xb(m.wc)+'" y1="'+Ym(0)+'" x2="'+Xb(m.wc)+'" y2="'+Yp(-180)+'" stroke="var(--good)" stroke-dasharray="2 4"/>'}
  if(isFinite(m.w180)&&m.w180<Math.pow(10,lb)){b+='<line x1="'+Xb(m.w180)+'" y1="'+Ym(0)+'" x2="'+Xb(m.w180)+'" y2="'+Ym(Math.max(-50,-m.MG))+'" stroke="var(--warn)" stroke-width="3"/><text x="'+(Xb(m.w180)+5)+'" y="'+(Ym(0)+(m.MG>0?14:-6))+'" fill="var(--warn)" '+MONO+'>MG</text><line x1="'+Xb(m.w180)+'" y1="'+Ym(0)+'" x2="'+Xb(m.w180)+'" y2="'+Yp(-180)+'" stroke="var(--warn)" stroke-dasharray="2 4"/>'}
  b+='<line x1="'+Xb(w)+'" y1="12" x2="'+Xb(w)+'" y2="282" stroke="var(--fg)" stroke-width="1.2"/><circle cx="'+Xb(w)+'" cy="'+Ym(Math.max(-50,Math.min(40,20*Math.log10(M))))+'" r="4.5" fill="'+SIG+'"/><circle cx="'+Xb(w)+'" cy="'+Yp(Math.max(-280,F))+'" r="4.5" fill="'+PH+'"/>';
  b+='<text x="'+(Wb-R-4)+'" y="26" text-anchor="end" fill="'+SIG+'" '+MONO+'>módulo</text><text x="'+(Wb-R-4)+'" y="174" text-anchor="end" fill="'+PH+'" '+MONO+'>fase</text><text x="'+Xb(0.1)+'" y="296" text-anchor="middle" fill="var(--muted)" '+MONO+'>0,1</text><text x="'+Xb(1)+'" y="296" text-anchor="middle" fill="var(--muted)" '+MONO+'>1</text><text x="'+Xb(10)+'" y="296" text-anchor="middle" fill="var(--muted)" '+MONO+'>10</text></svg>';
  $('v1Bd').innerHTML=b;
  var est=m.MF>0&&m.MG>0;
  $('v1Out').innerHTML='<div><b>En ω = '+fx(w,2)+':</b> largo de la flecha |L| = '+fx(M,2)+' ('+fx(20*Math.log10(M),1)+' dB) · ángulo ∠L = '+fx(F,0)+'°</div><div><b>Márgenes con K = '+fx(S.K,1)+':</b> MF = '+fx(m.MF,1)+'° en ωc = '+fx(m.wc,2)+' · MG = '+fx(m.MG,1)+' dB en ω180 = '+fx(m.w180,2)+' (corta el eje real en −'+fx(m.a,2)+')</div><div><b style="color:var(--'+(est?'good':'warn')+')">'+(est?'Estable':'Inestable')+'</b>: el corte con el eje real queda '+(est?'a la derecha':'a la izquierda')+' de −1.</div>';
  window.__v1={m:m,M:M,F:F,K:S.K,w:w}}
 var an=loop(function(){var e=$('v1W'),v=+e.value+0.02;if(v>+e.max)v=+e.min;e.value=v;draw()});
 $('v1K').addEventListener('input',draw);$('v1W').addEventListener('input',draw);$('v1Play').addEventListener('click',function(){an.toggle($('v1Play'),'▶ Barrer la frecuencia','⏸ Parar')});draw();
})();

/* ============ 2 · Bode por asíntotas, paso a paso ============ */
(function(){if(!$('v2Next'))return;var st=0;
 /* G(s) = 100/(s(s+2)(s+10)) = 5/(s(1+s/2)(1+s/10)) */
 var F=[{t:'Ganancia K<sub>B</sub> = 5',d:'Una recta horizontal a 20·log 5 = 14 dB. Fase 0°.',m:function(w){return 20*Math.log10(5)},p:function(){return 0}},
  {t:'Integrador 1/s',d:'Recta de −20 dB/déc que pasa por 0 dB en ω = 1. Fase −90° en todas las frecuencias.',m:function(w){return -20*Math.log10(w)},p:function(){return -90}},
  {t:'Polo en ω = 2',d:'Nada hasta la esquina ω = 2; desde ahí, −20 dB/déc más. Fase: de 0° a −90°, con −45° en la esquina.',m:function(w){return w<2?0:-20*Math.log10(w/2)},p:function(w){return pa(w,2)}},
  {t:'Polo en ω = 10',d:'Nada hasta ω = 10; desde ahí, otros −20 dB/déc. Fase: otros −90°, con −45° en ω = 10.',m:function(w){return w<10?0:-20*Math.log10(w/10)},p:function(w){return pa(w,10)}}];
 function pa(w,c){return w<c/10?0:w>c*10?-90:-45*(Math.log10(w/c)+1)}
 var S={N:1,p:[-2,-10],K:100},COL=['var(--good)',PH,'#7d45c9','var(--warn)'];
 function draw(){var W=680,H=330,L=44,R=10,la=-1,lb=2,X=function(q){return L+(Math.log10(q)-la)/(lb-la)*(W-L-R)},Ym=function(d){return 14+(40-d)/120*140},Yp=function(f){return 180+(0-f)/270*130},ws=logs(la,lb,180);
  var s='<svg viewBox="0 0 '+W+' '+H+'" class="plot" role="img" aria-label="Construcción del Bode asintótico sumando un factor en cada paso" style="width:100%;height:auto;min-width:520px">';
  [0.1,1,10,100].forEach(function(q){s+='<line x1="'+X(q)+'" y1="14" x2="'+X(q)+'" y2="310" stroke="var(--line)"/><text x="'+X(q)+'" y="325" text-anchor="middle" fill="var(--muted)" '+MONO+'>'+fx(q,1)+'</text>'});
  [40,0,-40,-80].forEach(function(d){s+='<line x1="'+L+'" y1="'+Ym(d)+'" x2="'+(W-R)+'" y2="'+Ym(d)+'" stroke="var(--line)"'+(d===0?' stroke-dasharray="4 4"':'')+'/><text x="'+(L-5)+'" y="'+(Ym(d)+4)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>'+fx(d,0)+'</text>'});
  [0,-90,-180,-270].forEach(function(f){s+='<line x1="'+L+'" y1="'+Yp(f)+'" x2="'+(W-R)+'" y2="'+Yp(f)+'" stroke="var(--line)"'+(f===-180?' stroke-dasharray="4 4"':'')+'/><text x="'+(L-5)+'" y="'+(Yp(f)+4)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>'+fx(f,0)+'°</text>'});
  var n=Math.min(st,4);
  for(var i=0;i<n;i++){var on=i===n-1&&st<=4;
   s+='<polyline fill="none" stroke="'+COL[i]+'" stroke-width="'+(on?2.2:1.2)+'" opacity="'+(on?0.95:0.45)+'" stroke-dasharray="6 4" points="'+ws.map(function(q){return X(q).toFixed(1)+','+Ym(F[i].m(q)).toFixed(1)}).join(' ')+'"/>';
   s+='<polyline fill="none" stroke="'+COL[i]+'" stroke-width="'+(on?2.2:1.2)+'" opacity="'+(on?0.95:0.45)+'" stroke-dasharray="6 4" points="'+ws.map(function(q){return X(q).toFixed(1)+','+Yp(F[i].p(q)).toFixed(1)}).join(' ')+'"/>'}
  if(n>0){s+='<polyline fill="none" stroke="var(--fg)" stroke-width="3" points="'+ws.map(function(q){var v=0;for(var i=0;i<n;i++)v+=F[i].m(q);return X(q).toFixed(1)+','+Ym(Math.max(-80,Math.min(40,v))).toFixed(1)}).join(' ')+'"/>';
   s+='<polyline fill="none" stroke="var(--fg)" stroke-width="3" points="'+ws.map(function(q){var v=0;for(var i=0;i<n;i++)v+=F[i].p(q);return X(q).toFixed(1)+','+Yp(v).toFixed(1)}).join(' ')+'"/>'}
  if(st>=5){s+='<polyline fill="none" stroke="'+SIG+'" stroke-width="2.4" points="'+ws.map(function(q){return X(q).toFixed(1)+','+Ym(Math.max(-80,Math.min(40,20*Math.log10(mag(S,q))))).toFixed(1)}).join(' ')+'"/><polyline fill="none" stroke="'+SIG+'" stroke-width="2.4" points="'+ws.map(function(q){return X(q).toFixed(1)+','+Yp(phase(S,q)).toFixed(1)}).join(' ')+'"/>'}
  s+='<text x="'+(W-R-4)+'" y="28" text-anchor="end" fill="var(--muted)" '+MONO+'>módulo (dB)</text><text x="'+(W-R-4)+'" y="194" text-anchor="end" fill="var(--muted)" '+MONO+'>fase</text></svg>';
  $('v2Pl').innerHTML=s;
  var txt=st===0?'<b>Paso 0 · Forma de Bode.</b> Se saca factor común para que cada factor valga 1 en ω = 0: G(s) = 100/(s(s + 2)(s + 10)) = 5/(s(1 + s/2)(1 + s/10)). Esquinas: 2 y 10.':st<=4?'<b>Paso '+st+' · '+F[st-1].t+'.</b> '+F[st-1].d+(st>1?' La línea gruesa es la <b>suma</b> de todo lo dibujado hasta ahora.':''):'<b>Paso 5 · Curva real.</b> En azul, la curva exacta: se separa de las asíntotas 3 dB en cada esquina, y la fase real es suave. Pendientes finales: −20, −40 y −60 dB/déc.';
  $('v2Txt').innerHTML=txt;$('v2Prev').disabled=st===0;$('v2Next').disabled=st===5;window.__v2={st:st}}
 var an=loop(function(){st=st>=5?0:st+1;draw();if(st===5)an.stop($('v2Play'),'▶ Reproducir')});
 $('v2Next').addEventListener('click',function(){st=Math.min(5,st+1);draw()});$('v2Prev').addEventListener('click',function(){st=Math.max(0,st-1);draw()});
 $('v2Play').addEventListener('click',function(){if(!an.on()&&st>=5){st=0;draw()}var o=an;o.toggle($('v2Play'),'▶ Reproducir','⏸ Parar')});
 /* más lento que el resto: un paso cada 1,6 s */
 an=(function(step){var id=null,on=false;return{toggle:function(btn,l1,l2){on=!on;btn.textContent=on?l2:l1;if(on){(function f(){if(!on)return;step();if(on)id=setTimeout(f,1600)})()}else clearTimeout(id)},stop:function(btn,l1){on=false;clearTimeout(id);btn.textContent=l1},on:function(){return on}}})(function(){st=st>=5?0:st+1;draw();if(st===5)an.stop($('v2Play'),'▶ Reproducir')});
 draw();
})();

/* ============ 3 · Resonancia, ancho de banda y margen de fase según ζ ============ */
(function(){if(!$('v3Z'))return;
 function draw(){var z=+$('v3Z').value;$('v3Zo').textContent=fx(z,2);
  var T=function(u){return 1/Math.hypot(1-u*u,2*z*u)},ur=z<Math.SQRT1_2?Math.sqrt(1-2*z*z):0,Mr=z<Math.SQRT1_2?1/(2*z*Math.sqrt(1-z*z)):1,ub=Math.sqrt(1-2*z*z+Math.sqrt(4*Math.pow(z,4)-4*z*z+2)),MF=Math.atan(2*z/Math.sqrt(Math.sqrt(1+4*Math.pow(z,4))-2*z*z))*D,Mp=z<1?Math.exp(-z*Math.PI/Math.sqrt(1-z*z)):0;
  var W=330,H=250,L=40,R=10,la=-1,lb=1,X=function(u){return L+(Math.log10(u)-la)/(lb-la)*(W-L-R)},Y=function(d){return 16+(20-d)/60*200},us=logs(la,lb,200);
  var s='<svg viewBox="0 0 '+W+' '+H+'" class="plot" role="img" aria-label="Módulo del lazo cerrado con el pico de resonancia y el ancho de banda" style="width:100%;height:auto">';
  s+='<line x1="'+L+'" y1="'+Y(0)+'" x2="'+(W-R)+'" y2="'+Y(0)+'" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="'+(L-4)+'" y="'+(Y(0)+4)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>0 dB</text>';
  s+='<line x1="'+L+'" y1="'+Y(-3)+'" x2="'+(W-R)+'" y2="'+Y(-3)+'" stroke="var(--good)" stroke-dasharray="2 4"/><text x="'+(L-4)+'" y="'+(Y(-3)+12)+'" text-anchor="end" fill="var(--good)" '+MONO+'>−3</text>';
  s+='<rect x="'+L+'" y="16" width="'+(X(ub)-L)+'" height="200" fill="var(--good)" opacity=".09"/>';
  s+='<polyline fill="none" stroke="'+SIG+'" stroke-width="2.4" points="'+us.map(function(u){return X(u).toFixed(1)+','+Y(Math.max(-40,Math.min(20,20*Math.log10(T(u))))).toFixed(1)}).join(' ')+'"/>';
  if(ur>0){s+='<circle cx="'+X(ur)+'" cy="'+Y(Math.min(20,20*Math.log10(Mr)))+'" r="4.5" fill="var(--warn)"/><text x="'+(X(ur)+8)+'" y="'+(Y(Math.min(20,20*Math.log10(Mr)))+2)+'" fill="var(--warn)" '+MONO+'>Mr</text>'}
  s+='<line x1="'+X(ub)+'" y1="16" x2="'+X(ub)+'" y2="216" stroke="var(--good)"/><text x="'+X(ub)+'" y="232" text-anchor="middle" fill="var(--good)" '+MONO+'>ωb</text><text x="'+X(1)+'" y="246" text-anchor="middle" fill="var(--muted)" '+MONO+'>ω = ωn</text><text x="'+((L+X(ub))/2)+'" y="30" text-anchor="middle" fill="var(--good)" '+MONO+'>ancho de banda</text></svg>';
  $('v3F').innerHTML=s;
  /* escalón */
  var W2=330,H2=250,T2=14,X2=function(t){return L+t/T2*(W2-L-R)},Y2=function(v){return H2-28-v/1.9*(H2-44)},pts=[],n=300;
  for(var i=0;i<=n;i++){var t=T2*i/n,y;if(z<1){var wd=Math.sqrt(1-z*z);y=1-Math.exp(-z*t)*(Math.cos(wd*t)+z/wd*Math.sin(wd*t))}else y=1-Math.exp(-t)*(1+t);pts.push(X2(t).toFixed(1)+','+Y2(y).toFixed(1))}
  var e='<svg viewBox="0 0 '+W2+' '+H2+'" class="plot" role="img" aria-label="Respuesta al escalón del mismo sistema" style="width:100%;height:auto"><line x1="'+L+'" y1="'+Y2(0)+'" x2="'+(W2-R)+'" y2="'+Y2(0)+'" stroke="var(--muted)"/><line x1="'+L+'" y1="'+Y2(1)+'" x2="'+(W2-R)+'" y2="'+Y2(1)+'" stroke="var(--muted)" stroke-dasharray="4 4"/><text x="'+(L-4)+'" y="'+(Y2(1)+4)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>1</text><polyline fill="none" stroke="'+SIG+'" stroke-width="2.4" points="'+pts.join(' ')+'"/>';
  if(z<1){var tp=Math.PI/Math.sqrt(1-z*z);e+='<circle cx="'+X2(tp)+'" cy="'+Y2(1+Mp)+'" r="4.5" fill="var(--warn)"/><text x="'+(X2(tp)+8)+'" y="'+(Y2(1+Mp)-2)+'" fill="var(--warn)" '+MONO+'>Mp '+fx(Mp*100,0)+' %</text>'}
  e+='<text x="'+(W2-R)+'" y="'+(H2-8)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>tiempo · ωn</text></svg>';$('v3S').innerHTML=e;
  $('v3Out').innerHTML='<div><b>En frecuencia:</b> '+(ur>0?'pico de resonancia Mr = '+fx(Mr,2)+' ('+fx(20*Math.log10(Mr),1)+' dB) en ωr = '+fx(ur,2)+'·ωn':'sin pico de resonancia (ζ ≥ 0,707)')+' · ancho de banda ωb = '+fx(ub,2)+'·ωn</div><div><b>En el tiempo:</b> sobrepico Mp = '+fx(Mp*100,1)+' %</div><div><b>Margen de fase</b> del lazo abierto: MF = '+fx(MF,1)+'° (la regla rápida MF ≈ 100·ζ da '+fx(100*z,0)+'°)</div>';
  window.__v3={z:z,Mr:Mr,ur:ur,ub:ub,MF:MF,Mp:Mp}}
 $('v3Z').addEventListener('input',draw);draw();
})();

/* ============ 4 · Contar vueltas alrededor de −1 ============ */
(function(){if(!$('v4Case'))return;
 var CASES=[{S:{N:0,p:[-1,-2,-3],K:30},P:0,t:'K = 30 en K/((s+1)(s+2)(s+3))',r:[-2.5,5.6,-3.4,3.4]},{S:{N:0,p:[-1,-2,-3],K:120},P:0,t:'K = 120 en K/((s+1)(s+2)(s+3))',r:[-6,21,-12,12]},
  {S:{N:0,p:[1],K:2},P:1,t:'K = 2 en K/(s − 1): lazo abierto inestable',r:[-2.6,0.8,-1.5,1.5]},{S:{N:0,p:[1],K:0.5},P:1,t:'K = 0,5 en K/(s − 1): lazo abierto inestable',r:[-2.6,0.8,-1.5,1.5]}];
 var k=0,PTS=[],idx=0,N=0;
 function build(){var c=CASES[k],n=420,a=[];for(var i=0;i<=n;i++){var u=-1+2*i/n,w=Math.tan(u*Math.PI/2*0.9985);a.push(Lw(c.S,w))}PTS=a;
  var tot=0;for(i=1;i<a.length;i++){var d=Math.atan2(a[i][1],a[i][0]+1)-Math.atan2(a[i-1][1],a[i-1][0]+1);while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;tot+=d}
  /* cierre del contorno: de L(+j∞) a L(−j∞) es el origen, sin giro */
  N=Math.round(-tot/(2*Math.PI))+0;idx=0}
 function ang(i){var tot=0;for(var j=1;j<=i;j++){var d=Math.atan2(PTS[j][1],PTS[j][0]+1)-Math.atan2(PTS[j-1][1],PTS[j-1][0]+1);while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;tot+=d}return tot}
 function draw(){var c=CASES[k],r=c.r,W=420,H=330,X=function(x){return (x-r[0])/(r[1]-r[0])*W},Y=function(y){return H-(y-r[2])/(r[3]-r[2])*H};
  var s='<svg viewBox="0 0 '+W+' '+H+'" class="plot" role="img" aria-label="Curva de Nyquist completa con el punto −1 y el vector que gira al recorrerla" style="width:100%;height:auto"><line x1="0" y1="'+Y(0)+'" x2="'+W+'" y2="'+Y(0)+'" stroke="var(--muted)"/><line x1="'+X(0)+'" y1="0" x2="'+X(0)+'" y2="'+H+'" stroke="var(--muted)"/>';
  var half=PTS.length>>1;
  s+='<polyline fill="none" stroke="'+SIG+'" stroke-width="2" stroke-dasharray="6 4" opacity=".7" points="'+PTS.slice(0,half+1).map(function(p){return X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)}).join(' ')+'"/>';
  s+='<polyline fill="none" stroke="'+SIG+'" stroke-width="2.4" points="'+PTS.slice(half).map(function(p){return X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)}).join(' ')+'"/>';
  [0.3,0.62,0.8].forEach(function(f){var i=Math.round(f*(PTS.length-1)),p=PTS[i],q=PTS[Math.min(PTS.length-1,i+3)];if(Math.hypot(X(q[0])-X(p[0]),Y(q[1])-Y(p[1]))>0.5){var a=Math.atan2(Y(q[1])-Y(p[1]),X(q[0])-X(p[0])),x=X(p[0]),y=Y(p[1]);s+='<path d="M'+(x+7*Math.cos(a)).toFixed(1)+' '+(y+7*Math.sin(a)).toFixed(1)+'L'+(x-6*Math.cos(a-0.6)).toFixed(1)+' '+(y-6*Math.sin(a-0.6)).toFixed(1)+'L'+(x-6*Math.cos(a+0.6)).toFixed(1)+' '+(y-6*Math.sin(a+0.6)).toFixed(1)+'Z" fill="'+SIG+'"/>'}});
  var p=PTS[idx];s+=arrow(X(-1),Y(0),X(p[0]),Y(p[1]),'var(--warn)',2.4)+'<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="5" fill="'+SIG+'"/><circle cx="'+X(-1)+'" cy="'+Y(0)+'" r="5" fill="var(--surface)" stroke="var(--warn)" stroke-width="2.4"/><text x="'+X(-1)+'" y="'+(Y(0)+20)+'" text-anchor="middle" fill="var(--warn)" '+MONO+'>−1</text></svg>';
  $('v4Pl').innerHTML=s;
  var g=-ang(idx)/(2*Math.PI),Z=N+c.P;
  $('v4Out').innerHTML='<div><b>Giro acumulado del vector rojo:</b> '+fx(g,2)+' vueltas en sentido horario'+(g<-0.02?' (negativo = antihorario)':'')+'</div><div><b>Al terminar:</b> N = '+fx(N,0)+(N<0?' (una vuelta antihoraria)':'')+' · P = '+c.P+' (polos de lazo abierto en el semiplano derecho) → Z = N + P = <b>'+Z+'</b></div><div><b style="color:var(--'+(Z===0?'good':'warn')+')">'+(Z===0?'Lazo cerrado estable':'Lazo cerrado inestable: '+Z+' polo'+(Z>1?'s':'')+' en el semiplano derecho')+'</b></div>';
  window.__v4={N:N,P:c.P,Z:Z,k:k,g:g,done:idx===PTS.length-1}}
 var an=loop(function(){idx+=4;if(idx>=PTS.length-1){idx=PTS.length-1;an.stop($('v4Play'),'▶ Recorrer la curva')}draw()});
 $('v4Case').addEventListener('change',function(){an.stop($('v4Play'),'▶ Recorrer la curva');k=+$('v4Case').value;build();draw()});
 $('v4Play').addEventListener('click',function(){if(!an.on()&&idx>=PTS.length-1)idx=0;an.toggle($('v4Play'),'▶ Recorrer la curva','⏸ Parar')});
 $('v4End').addEventListener('click',function(){an.stop($('v4Play'),'▶ Recorrer la curva');idx=PTS.length-1;draw()});
 build();draw();
})();
})();
