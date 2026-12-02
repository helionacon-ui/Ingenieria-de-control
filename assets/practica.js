/* Entrenadores nuevos: dibuja la respuesta, identifica el PID, comandos de MATLAB y repaso espaciado de teoría */
(function(){
var $=function(i){return document.getElementById(i)};
var pk=function(a){return a[Math.floor(Math.random()*a.length)]};
function fx(v,d){if(!isFinite(v))return '∞';var s=(Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>-1)s=s.replace(/\.?0+$/,'');return s.replace('.',',').replace(/^-/,'−')}
function num(s){return parseFloat(String(s).replace(',','.').replace('−','-'))}
function get(k,def){try{var v=JSON.parse(localStorage.getItem(k));return v==null?def:v}catch(e){return def}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var MONO='font-family="ui-monospace,monospace" font-size="11"';
/* gráfica sencilla: series=[{pts,color,dash,w}] */
function chart(el,series,T,ymax,extra,aria){var W=460,H=240,L=40,R=12,Tp=14,B=30;var X=function(t){return L+t/T*(W-L-R)},Y=function(v){return H-B-v/ymax*(H-B-Tp)};
 var s='<svg viewBox="0 0 '+W+' '+H+'" class="plot" role="img" aria-label="'+aria+'" style="width:100%;height:auto"><line x1="'+L+'" y1="'+(H-B)+'" x2="'+(W-R)+'" y2="'+(H-B)+'" stroke="var(--muted)"/><line x1="'+L+'" y1="'+(H-B)+'" x2="'+L+'" y2="'+Tp+'" stroke="var(--muted)"/>';
 if(extra)s+=extra(X,Y,W,H,L,R,B);
 series.forEach(function(q){s+='<polyline fill="none" stroke="'+q.color+'" stroke-width="'+(q.w||2.2)+'"'+(q.dash?' stroke-dasharray="'+q.dash+'"':'')+' points="'+q.pts.map(function(p){return X(p[0]).toFixed(1)+','+Y(Math.max(0,Math.min(p[1],ymax*1.04))).toFixed(1)}).join(' ')+'"/>'});
 s+='<text x="'+(W-R)+'" y="'+(H-9)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>'+fx(T,1)+' s</text><text x="'+L+'" y="'+(H-9)+'" text-anchor="middle" fill="var(--muted)" '+MONO+'>0</text></svg>';el.innerHTML=s}
function href(X,Y,W,L,R,v,lab){return '<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(W-R)+'" y2="'+Y(v)+'" stroke="var(--muted)" stroke-dasharray="5 4"/><text x="'+(L-5)+'" y="'+(Y(v)+4)+'" text-anchor="end" fill="var(--muted)" '+MONO+'>'+lab+'</text>'}

/* ============ 1 · Dibuja la respuesta: K/(s(s+a)) ============ */
function sim2(K,a,ramp,T){var n=900,dt=T/n,y=0,v=0,o=[[0,0]];function f(t,y,v){return K*((ramp?t:1)-y)-a*v}
 for(var i=0;i<n;i++){var t=i*dt,k1y=v,k1v=f(t,y,v),k2y=v+dt/2*k1v,k2v=f(t+dt/2,y+dt/2*k1y,v+dt/2*k1v),k3y=v+dt/2*k2v,k3v=f(t+dt/2,y+dt/2*k2y,v+dt/2*k2v),k4y=v+dt*k3v,k4v=f(t+dt,y+dt*k3y,v+dt*k3v);y+=dt/6*(k1y+2*k2y+2*k3y+k4y);v+=dt/6*(k1v+2*k2v+2*k3v+k4v);o.push([t+dt,y])}return o}
(function(){if(!$('drNew'))return;var Q=null;
 function gen(){var K,a,z;do{a=pk([1,2,3,4,5,6]);K=pk([4,8,9,10,16,20,25,36,40]);z=a/(2*Math.sqrt(K))}while(z<0.2||z>0.8);
  var wn=Math.sqrt(K),wd=wn*Math.sqrt(1-z*z),Mp=Math.exp(-z*Math.PI/Math.sqrt(1-z*z));return{K:K,a:a,z:z,wn:wn,wd:wd,pico:1+Mp,tp:Math.PI/wd,ts:4/(z*wn),ev:a/K}}
 var F=[['drPico','pico','valor del pico',0.03,2],['drTp','tp','tiempo de pico',0.05,2],['drTs','ts','tiempo de establecimiento',0.08,2],['drEv','ev','error ante rampa',0.03,3]];
 function nuevo(){Q=gen();$('drEnun').innerHTML='G(s) = '+Q.K+' / (s(s + '+Q.a+')), con realimentación unitaria.';F.forEach(function(f){var e=$(f[0]);e.value='';e.className=''});$('drRes').innerHTML='';$('drSol').hidden=true;$('drPlots').hidden=true}
 function comprobar(){var ok=0;F.forEach(function(f){var e=$(f[0]),v=num(e.value),t=Q[f[1]],good=isFinite(v)&&Math.abs(v-t)<=f[3]*Math.abs(t)+0.005;e.className=good?'ok':'ko';ok+=good});
  $('drRes').innerHTML=ok===4?'<b style="color:var(--good)">Las cuatro bien.</b> Ya puedes dibujarla: mira la solución para comparar tu dibujo.':'<b style="color:var(--warn)">'+ok+' de 4.</b> Revisa las casillas en rojo o abre la solución.';
  var h=get('ic-dr',{n:0,ok:0});h.n++;h.ok+=ok===4?1:0;set('ic-dr',h);$('drStat').textContent='Ejercicios comprobados: '+h.n+' · perfectos: '+h.ok}
 function sol(){var q=Q,T=Math.max(1.3*q.ts,3*q.tp);
  $('drSol').hidden=false;$('drSol').innerHTML='<ol><li><b>Lazo cerrado:</b> '+q.K+'/(s² + '+q.a+'s + '+q.K+') → ω<sub>n</sub> = √'+q.K+' = '+fx(q.wn,3)+' rad/s; ζ = '+q.a+'/(2·'+fx(q.wn,3)+') = '+fx(q.z,3)+'.</li><li><b>Pico:</b> M<sub>p</sub> = e<sup>−ζπ/√(1−ζ²)</sup> = '+fx((q.pico-1)*100,1)+' % → la salida llega a <b>'+fx(q.pico,2)+'</b>.</li><li><b>Tiempo de pico:</b> ω<sub>d</sub> = '+fx(q.wd,3)+' → t<sub>p</sub> = π/ω<sub>d</sub> = <b>'+fx(q.tp,2)+' s</b>.</li><li><b>Establecimiento:</b> t<sub>s</sub> ≈ 4/(ζω<sub>n</sub>) = <b>'+fx(q.ts,2)+' s</b>.</li><li><b>Rampa:</b> K<sub>v</sub> = '+q.K+'/'+q.a+' = '+fx(q.K/q.a,2)+' → error = <b>'+fx(q.ev,3)+'</b>. Asíntota y = t − '+fx(q.ev,3)+'.</li></ol>';
  $('drPlots').hidden=false;
  chart($('drP1'),[{pts:sim2(q.K,q.a,false,T),color:'var(--signal,var(--accent))'}],T,q.pico+0.2,function(X,Y,W,H,L,R,B){return href(X,Y,W,L,R,1,'1')+'<circle cx="'+X(q.tp)+'" cy="'+Y(q.pico)+'" r="4.5" fill="var(--warn)"/><text x="'+(X(q.tp)+8)+'" y="'+(Y(q.pico)-4)+'" fill="var(--warn)" '+MONO+'>'+fx(q.pico,2)+' en '+fx(q.tp,2)+' s</text><line x1="'+X(q.ts)+'" y1="'+(H-B)+'" x2="'+X(q.ts)+'" y2="'+Y(1)+'" stroke="var(--good)" stroke-dasharray="3 3"/><text x="'+X(q.ts)+'" y="'+(H-B+13)+'" text-anchor="middle" fill="var(--good)" '+MONO+'>ts</text>'},'Respuesta al escalón con el pico y el tiempo de establecimiento');
  chart($('drP2'),[{pts:sim2(q.K,q.a,true,T),color:'var(--signal,var(--accent))'}],T,T,function(X,Y){return '<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(T)+'" y2="'+Y(T)+'" stroke="var(--muted)" stroke-dasharray="5 4"/><line x1="'+X(q.ev)+'" y1="'+Y(0)+'" x2="'+X(T)+'" y2="'+Y(T-q.ev)+'" stroke="var(--warn)" stroke-dasharray="2 4"/><text x="'+(X(T*0.8)-6)+'" y="'+(Y(T*0.8-q.ev)+16)+'" fill="var(--warn)" '+MONO+'>error '+fx(q.ev,2)+'</text>'},'Respuesta a la rampa con la asíntota desplazada el error')}
 $('drNew').addEventListener('click',nuevo);$('drChk').addEventListener('click',comprobar);$('drShow').addEventListener('click',sol);nuevo();
 var h=get('ic-dr',{n:0,ok:0});if(h.n)$('drStat').textContent='Ejercicios comprobados: '+h.n+' · perfectos: '+h.ok;
 window.__dr={gen:gen,get:function(){return Q}};
})();

/* ============ 2 · ¿Qué parámetro del PID ha cambiado? ============ */
function simPID(c,p,T){/* planta p.k/((s+1)(s+p.b)), escalón en t=1, derivada filtrada sobre el error */
 var dt=0.002,n=Math.round(T/dt),x1=0,x2=0,I=0,ef=0,o=[],N=20,Tf=Math.max(c.Kd/Math.max(c.Kp,1e-6)/N,0.01);
 for(var i=0;i<=n;i++){var t=i*dt,r=t>=1?1:0,y=x1,e=r-y,de=(e-ef)/Tf;ef+=dt*de;I+=dt*c.Ki*e;var u=c.Kp*e+I+c.Kd*de;
  var dx1=x2,dx2=-(1+p.b)*x2-p.b*x1+p.k*u;x1+=dt*dx1;x2+=dt*dx2;if(i%10===0)o.push([t,y])}return o}
(function(){if(!$('piNew'))return;var Q=null,done=false;
 var TIPOS=[{k:'kd',why:'Más K<sub>d</sub> frena la subida cerca de la consigna: <b>menos sobrepico</b> y menos oscilación. Como sigue habiendo integral, acaba en 1.'},
  {k:'kp',why:'Más K<sub>p</sub>: <b>sube más deprisa</b> desde el principio y con más sobrepico. Acaba en 1.'},
  {k:'ki',why:'Más K<sub>i</sub>: el arranque es casi igual, pero la integral empuja de más: <b>más sobrepico</b> y oscilación más lenta en apagarse. Acaba en 1.'},
  {k:'ki0',why:'Sin K<sub>i</sub> y con una planta sin polos en el origen, el lazo es tipo 0: <b>la salida se queda por debajo de 1</b> (error permanente 1/(1 + K<sub>p</sub>·K)).'}];
 function mod(b,k){var c={Kp:b.Kp,Ki:b.Ki,Kd:b.Kd};if(k==='kd')c.Kd=b.Kd*3;if(k==='kp')c.Kp=b.Kp*1.5;if(k==='ki')c.Ki=b.Ki*2;if(k==='ki0'){c.Ki=0;c.Kd=b.Kd*3}return c}
 function lab(c){return 'K<sub>p</sub> = '+fx(c.Kp,2)+', K<sub>i</sub> = '+fx(c.Ki,2)+', K<sub>d</sub> = '+fx(c.Kd,2)}
 function met(c,p){var q=simPID(c,p,15),mx=0,tr=15;for(var i=0;i<q.length;i++){if(q[i][1]>mx)mx=q[i][1];if(tr===15&&q[i][1]>=0.5)tr=q[i][0]}return[mx,q[q.length-1][1],tr]}
 function vale(b,p){var B=met(b,p),d=met(mod(b,'kd'),p),k=met(mod(b,'kp'),p),i=met(mod(b,'ki'),p),z=met(mod(b,'ki0'),p);return B[0]>1.08&&d[0]<B[0]-0.04&&k[0]>B[0]+0.03&&k[2]<B[2]&&i[0]>B[0]+0.04&&z[1]<0.95&&Math.abs(B[1]-1)<0.03}
 function gen(){var b,pb,p,n=0;do{b={Kp:pk([4,6,8,10]),Ki:pk([2,3,4]),Kd:pk([0.3,0.5,0.8])};pb=pk([1,2,3]);p={b:pb,k:pb};n++}while(!vale(b,p)&&n<60);var t=pk(TIPOS);return{base:b,p:p,t:t,opts:TIPOS.map(function(x){return{k:x.k,c:mod(b,x.k)}}).sort(function(){return Math.random()-0.5})}}
 function nuevo(){Q=gen();done=false;var T=15,a=simPID(Q.base,Q.p,T),m=simPID(mod(Q.base,Q.t.k),Q.p,T),ym=Math.max(1.3,Math.max.apply(null,a.concat(m).map(function(q){return q[1]}))+0.1);
  chart($('piPlot'),[{pts:a,color:'var(--signal,var(--accent))'},{pts:m,color:'var(--warn)',dash:'7 5'}],T,ym,function(X,Y,W,H,L,R){return href(X,Y,W,L,R,1,'1')},'Respuesta al escalón con el PID original en línea continua y el modificado en discontinua');
  $('piEnun').innerHTML='Planta sin polos en el origen y realimentación unitaria. <b>Continua (azul):</b> PID original con '+lab(Q.base)+'. <b>Discontinua (roja):</b> PID modificado. ¿Cuáles son sus parámetros?';
  $('piOpts').innerHTML=Q.opts.map(function(o,i){return '<button type="button" class="qo" data-k="'+o.k+'">'+'abcd'[i]+') '+lab(o.c)+'</button>'}).join('');$('piRes').innerHTML=''}
 $('piOpts').addEventListener('click',function(e){var b=e.target.closest('button.qo');if(!b||done)return;done=true;var ok=b.dataset.k===Q.t.k;
  [].forEach.call($('piOpts').children,function(x){x.disabled=true;if(x.dataset.k===Q.t.k)x.classList.add('ok');else if(x===b)x.classList.add('ko')});
  $('piRes').innerHTML=(ok?'<b style="color:var(--good)">Correcto.</b> ':'<b style="color:var(--warn)">No era esa.</b> ')+Q.t.why+'<br><b>Cómo descartar:</b> ¿acaba por debajo de 1? Entonces falta la integral. ¿Menos sobrepico? Más K<sub>d</sub>. ¿Más sobrepico y sube antes? Más K<sub>p</sub>. ¿Más sobrepico con el mismo arranque? Más K<sub>i</sub>.';
  var h=get('ic-pi',{n:0,ok:0});h.n++;h.ok+=ok?1:0;set('ic-pi',h);$('piStat').textContent='Aciertos: '+h.ok+' de '+h.n});
 $('piNew').addEventListener('click',nuevo);nuevo();var h=get('ic-pi',{n:0,ok:0});if(h.n)$('piStat').textContent='Aciertos: '+h.ok+' de '+h.n;
 window.__pi={gen:gen,sim:simPID,mod:mod,TIPOS:TIPOS,vale:vale};
})();

/* ============ 3 · Completa el comando de MATLAB ============ */
(function(){if(!$('mlList'))return;
 var B=[['Crear la función de transferencia 10/(s² + 2s):','G = ___(10, [1 2 0]);',['tf']],['Definir s para escribir G como una fórmula:',"s = ___('s');",['tf']],
  ['Lazo abierto con G en la cadena directa y H en la realimentación:','L = G ___ H;',['*']],['Lazo cerrado con realimentación H:','T = ___(G, H);',['feedback']],
  ['Margen de ganancia, margen de fase y sus frecuencias:','[Gm, Pm, Wcg, Wcp] = ___(L);',['margin']],['Pasar el margen de ganancia a dB:','Gm_dB = 20*___(Gm)',['log10']],
  ['Dibujar el diagrama de Bode de L:','___(L), grid on',['bode','margin']],['Dibujar el diagrama de Nyquist de L:','___(L)',['nyquist']],
  ['Respuesta al escalón del lazo cerrado:','___(T)',['step']],['Polos del lazo cerrado:','___(T)',['pole','roots']],
  ['Dibujar puntos medidos con el eje de frecuencias logarítmico:',"___(w, 20*log10(A), 'o-')",['semilogx']],['Dividir la ventana en dos gráficas (módulo arriba):','___(2,1,1)',['subplot']],
  ['Respuesta en frecuencia a partir de datos medidos (módulo A, fase en grados, frecuencias w):','sys = ___(A.*exp(1j*fase*pi/180), w);',['frd']],['Ancho de banda del lazo cerrado:','wb = ___(T)',['bandwidth']]];
 var cur=[];
 function nuevo(){cur=B.slice().sort(function(){return Math.random()-0.5}).slice(0,6);$('mlList').innerHTML=cur.map(function(q,i){var p=q[1].split('___');return '<li><div>'+q[0]+'</div><code class="ml-c">'+p[0].replace(/</g,'&lt;')+'<input type="text" id="ml'+i+'" aria-label="Comando que falta" autocomplete="off" autocapitalize="off" spellcheck="false" size="9">'+p[1].replace(/</g,'&lt;')+'</code><span class="ml-r" id="mlr'+i+'"></span></li>'}).join('');$('mlRes').innerHTML=''}
 function comprobar(){var ok=0;cur.forEach(function(q,i){var e=$('ml'+i),v=e.value.trim().toLowerCase(),good=q[2].indexOf(v)>-1;e.className=good?'ok':'ko';ok+=good;$('mlr'+i).innerHTML=good?' ✓':' → <b>'+q[2][0]+'</b>'});
  $('mlRes').innerHTML='<b>'+ok+' de '+cur.length+'.</b> '+(ok===cur.length?'Perfecto: pide otra tanda.':'Las respuestas correctas aparecen al lado de cada fallo.')}
 $('mlNew').addEventListener('click',nuevo);$('mlChk').addEventListener('click',comprobar);nuevo();window.__ml={B:B};
})();

/* ============ 4 · Repaso espaciado de teoría (cajas de Leitner) ============ */
(function(){if(!$('rpCard'))return;
 var C=window.REPASO||[],DIA=864e5,INT=[0,1,2,4,8,16],S=get('ic-repaso',{}),cur=null,shown=false;
 function due(){var now=Date.now();return C.filter(function(c){var s=S[c.id];return !s||s.due<=now}).sort(function(a,b){return ((S[a.id]||{}).box||0)-((S[b.id]||{}).box||0)})}
 function stats(){var b=[0,0,0,0,0,0];C.forEach(function(c){b[Math.min(5,(S[c.id]||{}).box||0)]++});$('rpStat').innerHTML='Para hoy: <b>'+due().length+'</b> · nuevas: '+b[0]+' · aprendiendo: '+(b[1]+b[2])+' · sabidas: '+(b[3]+b[4]+b[5])+' de '+C.length}
 function next(){var d=due();stats();shown=false;$('rpBtns').hidden=true;$('rpA').hidden=true;
  if(!d.length){cur=null;var t=Math.min.apply(null,C.map(function(c){return (S[c.id]||{}).due||0}));$('rpQ').innerHTML='<b>Hecho por hoy.</b> No queda ninguna tarjeta pendiente.';$('rpMeta').textContent='La siguiente te toca '+(t-Date.now()<DIA*1.5?'mañana':'dentro de '+Math.ceil((t-Date.now())/DIA)+' días')+'.';$('rpShow').hidden=true;return}
  cur=d[0];$('rpMeta').textContent=cur.tema+' · caja '+(((S[cur.id]||{}).box||0)+1)+' de 6';$('rpQ').innerHTML=cur.q;$('rpA').innerHTML=cur.a+' <a href="'+cur.l+'">Repasar en la guía</a>';$('rpShow').hidden=false;
  if(window.MathJax&&MathJax.typesetPromise)MathJax.typesetPromise([$('rpCard')]).catch(function(){})}
 function grade(g){if(!cur)return;var s=S[cur.id]||{box:0},box=g===2?Math.min(5,s.box+1):g===1?Math.max(1,s.box):1;S[cur.id]={box:box,due:Date.now()+(g===0?0:INT[box]*DIA)-(g===0?0:6*36e5)};if(g===0)S[cur.id].due=Date.now()+6e4;set('ic-repaso',S);next()}
 $('rpShow').addEventListener('click',function(){shown=true;$('rpA').hidden=false;$('rpBtns').hidden=false;$('rpShow').hidden=true});
 [].forEach.call(document.querySelectorAll('#rpBtns button'),function(b){b.addEventListener('click',function(){grade(+b.dataset.g)})});
 $('rpReset').addEventListener('click',function(){S={};set('ic-repaso',S);next()});next();window.__rp={C:C,due:due,grade:grade,state:function(){return S}};
})();
})();
