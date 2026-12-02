/* Cómo dibujar la respuesta al escalón y a la rampa: G(s) = K/(s(s+a)) con realimentación unitaria */
(function(){
var $=function(i){return document.getElementById(i)};if(!$('dbK'))return;
function fx(v,d){if(!isFinite(v))return '∞';var s=(Math.round(v*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);if(s.indexOf('.')>-1)s=s.replace(/\.?0+$/,'');return s.replace('.',',').replace(/^-/,'−')}
function sim(K,a,ramp,T){var n=1200,dt=T/n,y=0,v=0,o=[[0,0]];
 function f(t,y,v){var r=ramp?t:1;return K*(r-y)-a*v}
 for(var i=0;i<n;i++){var t=i*dt,k1y=v,k1v=f(t,y,v),k2y=v+dt/2*k1v,k2v=f(t+dt/2,y+dt/2*k1y,v+dt/2*k1v),k3y=v+dt/2*k2v,k3v=f(t+dt/2,y+dt/2*k2y,v+dt/2*k2v),k4y=v+dt*k3v,k4v=f(t+dt,y+dt*k3y,v+dt*k3v);
  y+=dt/6*(k1y+2*k2y+2*k3y+k4y);v+=dt/6*(k1v+2*k2v+2*k3v+k4v);o.push([t+dt,y])}return o}
var W=460,H=250,L=44,R=14,Tp=16,B=32;
function plot(id,pts,T,ymax,extra,aria){var X=function(t){return L+t/T*(W-L-R)},Y=function(v){return H-B-v/ymax*(H-B-Tp)};
 var mono='font-family="ui-monospace,monospace" font-size="11"',s='<svg viewBox="0 0 '+W+' '+H+'" class="plot" role="img" aria-label="'+aria+'" style="width:100%;height:auto">';
 s+='<line x1="'+L+'" y1="'+(H-B)+'" x2="'+(W-R)+'" y2="'+(H-B)+'" stroke="var(--muted)"/><line x1="'+L+'" y1="'+(H-B)+'" x2="'+L+'" y2="'+Tp+'" stroke="var(--muted)"/>';
 s+=extra(X,Y,mono);
 s+='<polyline fill="none" stroke="var(--signal,var(--accent))" stroke-width="2.4" points="'+pts.map(function(p){return X(p[0]).toFixed(1)+','+Y(Math.min(p[1],ymax*1.05)).toFixed(1)}).join(' ')+'"/>';
 s+='<text x="'+(W-R)+'" y="'+(H-10)+'" text-anchor="end" fill="var(--muted)" '+mono+'>'+fx(T,1)+' s</text><text x="'+L+'" y="'+(H-10)+'" text-anchor="middle" fill="var(--muted)" '+mono+'>0</text></svg>';
 $(id).innerHTML=s}
function draw(){var K=+$('dbK').value,a=+$('dbA').value;$('dbKo').textContent=fx(K,1);$('dbAo').textContent=fx(a,1);
 var wn=Math.sqrt(K),z=a/(2*wn),Kv=K/a,ev=1/Kv,under=z<1,wd=under?wn*Math.sqrt(1-z*z):0,Mp=under?Math.exp(-z*Math.PI/Math.sqrt(1-z*z)):0,tp=under?Math.PI/wd:NaN,ts=4/(z*wn);
 if(!under){var p1=(a-Math.sqrt(a*a-4*K))/2;ts=4/p1}
 var T=Math.max(1.3*ts,under?3*tp:0,2);
 var st=sim(K,a,false,T),rp=sim(K,a,true,T);
 plot('dbStep',st,T,Math.max(1.25,1+Mp+0.15),function(X,Y,m){var o='<line x1="'+L+'" y1="'+Y(1)+'" x2="'+(W-R)+'" y2="'+Y(1)+'" stroke="var(--muted)" stroke-dasharray="5 4"/><text x="'+(L-6)+'" y="'+(Y(1)+4)+'" text-anchor="end" fill="var(--muted)" '+m+'>1</text>';
   o+='<rect x="'+L+'" y="'+Y(1.02)+'" width="'+(W-L-R)+'" height="'+(Y(0.98)-Y(1.02))+'" fill="var(--good)" opacity=".16"/>';
   if(under){o+='<line x1="'+X(tp)+'" y1="'+(H-B)+'" x2="'+X(tp)+'" y2="'+Y(1+Mp)+'" stroke="var(--warn)" stroke-dasharray="3 3"/><circle cx="'+X(tp)+'" cy="'+Y(1+Mp)+'" r="4.5" fill="var(--warn)"/><text x="'+(X(tp)+8)+'" y="'+(Y(1+Mp)-4)+'" fill="var(--warn)" '+m+'>pico '+fx(1+Mp,2)+'</text><text x="'+X(tp)+'" y="'+(H-B+14)+'" text-anchor="middle" fill="var(--warn)" '+m+'>tp</text>'}
   if(ts<T)o+='<line x1="'+X(ts)+'" y1="'+(H-B)+'" x2="'+X(ts)+'" y2="'+Y(1)+'" stroke="var(--good)" stroke-dasharray="3 3"/><text x="'+X(ts)+'" y="'+(H-B+14)+'" text-anchor="middle" fill="var(--good)" '+m+'>ts</text>';
   return o},'Respuesta al escalón con el valor final, el pico y el tiempo de establecimiento marcados');
 plot('dbRamp',rp,T,T,function(X,Y,m){var o='<line x1="'+X(0)+'" y1="'+Y(0)+'" x2="'+X(T)+'" y2="'+Y(T)+'" stroke="var(--muted)" stroke-dasharray="5 4"/><text x="'+(X(T*0.62)-6)+'" y="'+(Y(T*0.62)-8)+'" text-anchor="end" fill="var(--muted)" '+m+'>rampa r = t</text>';
   o+='<line x1="'+X(ev)+'" y1="'+Y(0)+'" x2="'+X(T)+'" y2="'+Y(T-ev)+'" stroke="var(--phase,var(--warn))" stroke-dasharray="2 4" stroke-width="1.5"/>';
   var tm=T*0.86;o+='<line x1="'+X(tm)+'" y1="'+Y(tm)+'" x2="'+X(tm)+'" y2="'+Y(tm-ev)+'" stroke="var(--warn)" stroke-width="2.4"/><text x="'+(X(tm)-6)+'" y="'+(Y(tm-ev/2)+4)+'" text-anchor="end" fill="var(--warn)" '+m+'>error '+fx(ev,2)+'</text>';
   o+='<text x="'+X(ev)+'" y="'+(H-B+14)+'" text-anchor="middle" fill="var(--phase,var(--warn))" '+m+'>1/Kv</text>';return o},'Respuesta a la rampa: la salida acaba paralela a la rampa, por debajo una distancia igual al error');
 $('dbOut').innerHTML='<div style="display:block;width:100%"><b>Lazo cerrado:</b> '+fx(K,1)+'/(s² + '+fx(a,1)+'s + '+fx(K,1)+') · ωn = '+fx(wn,2)+' rad/s · ζ = '+fx(z,2)+(under?'':' (sin oscilación)')+'</div><div style="display:block;width:100%"><b>Escalón:</b> valor final 1'+(under?' · pico '+fx(1+Mp,2)+' ('+fx(Mp*100,0)+' %) en tp = '+fx(tp,2)+' s':' · sin sobrepico')+' · ts ≈ '+fx(ts,1)+' s</div><div style="display:block;width:100%"><b>Rampa:</b> Kv = '+fx(Kv,2)+' · error = 1/Kv = '+fx(ev,2)+' · asíntota y = t − '+fx(ev,2)+'</div>';
 window.__db={K:K,a:a,Mp:Mp,tp:tp,ev:ev,stMax:Math.max.apply(null,st.map(function(p){return p[1]})),rpErr:T-rp[rp.length-1][1],T:T}}
$('dbK').addEventListener('input',draw);$('dbA').addEventListener('input',draw);draw();
})();
