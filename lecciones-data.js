/* Lecciones largas de Ingeniería de Control: encadenan los reels de cada tema y se paran
   a preguntar al acabar cada parte. Necesita reels-data.js. */
(function () {
function f(v, d) { return (+v.toFixed(d === undefined ? 2 : d)).toString().replace('.', ',').replace('-', '−'); }
function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function dist(ok, xs) { var o = [ok]; xs.forEach(function (x) { if (o.indexOf(x) < 0 && o.length < 3) o.push(x); }); return o; }
/* preguntas fijas: [pregunta, opciones, correcta, explicación] */
var Q = {
 'ic-lazo': ['Con realimentación unitaria, ¿cuál es el lazo cerrado?', ['CG/(1 + CG)', 'CG/(1 − CG)', '1/(1 + CG)'], 0, 'La directa entre uno más el lazo.'],
 'ic-pid': ['¿Qué acción elimina el error permanente ante escalón?', ['La integral', 'La proporcional', 'La derivativa'], 0, 'La I acumula mientras haya error, hasta anularlo.'],
 'ic-windup': ['¿Qué causa el windup?', ['La integral sigue sumando con el actuador saturado', 'La derivada del ruido', 'Un escalón en la consigna'], 0, 'Se corrige con recálculo o integración condicional.'],
 'ic-patada': ['¿Cómo se evita la patada derivativa?', ['Derivando solo la medida (c = 0)', 'Quitando la integral', 'Subiendo Kₚ'], 0, 'Es el PID de dos grados de libertad.'],
 'ic-discreto': ['¿Por qué la forma de velocidad no sufre windup?', ['No guarda ningún sumatorio', 'Porque no tiene parte D', 'Porque usa trapecios'], 0, 'Solo calcula el incremento Δu.'],
 'ic-zn1': ['¿Cuándo NO vale ZN con la curva en S?', ['Si la planta tiene un integrador', 'Si es de tercer orden', 'Si K = 1'], 0, 'Solo vale sin oscilación y sin integradores.'],
 'ic-rele': ['En el método del relé, Kᵤ ≈', ['4d/(π·a)', 'πa/(4d)', 'd/a'], 0, 'd: amplitud del relé; a: amplitud de la salida.'],
 'ic-ff': ['Feedforward ideal con y = Gₚu + G_{d}d:', ['G_{ff} = −G_{d}/Gₚ', 'G_{ff} = −Gₚ/G_{d}', 'G_{ff} = 1/Gₚ'], 0, 'Impones Gₚ·G_{ff} + G_{d} = 0.'],
 'ic-cascada': ['En cascada, ¿qué lazo se sintoniza primero?', ['El interno', 'El externo', 'Los dos a la vez'], 0, 'Y debe ser 3 a 5 veces más rápido.'],
 'ic-bode': ['¿Qué pendiente aporta un integrador en el Bode?', ['−20 dB/déc', '−40 dB/déc', '+20 dB/déc'], 0, 'Y fase constante −90°.'],
 'ic-bode-ej': ['Un sistema con 3 polos y 2 ceros, ¿con qué fase acaba?', ['−90°', '−270°', '0°'], 0, '−90·(n − m) = −90°.'],
 'ic-margenes': ['Si subes la ganancia K del lazo, el MF…', ['Baja', 'Sube', 'No cambia'], 0, 'El cruce se va a la derecha, donde la fase es peor.'],
 'ic-nyquist': ['P = 0 y la curva rodea dos veces el −1. ¿Z?', ['2: inestable', '0: estable', '−2'], 0, 'Z = N + P = 2.'],
 'ic-ancho': ['MF = 60°. ¿Qué ζ aproximado?', ['0,6', '0,06', '6'], 0, 'MF ≈ 100·ζ.'],
 'ic-atraso': ['El atraso mejora el MF porque…', ['Lleva el cruce a donde la planta tenía más fase', 'Aporta fase positiva', 'Sube la ganancia en alta'], 0, 'Baja la ganancia en alta frecuencia.'],
 'ic-elegir': ['Piden atenuar el ruido de alta frecuencia. ¿Qué compensador?', ['Atraso', 'Adelanto', 'Derivativo puro'], 0, 'El adelanto aumentaría el ancho de banda y el ruido.'],
 'ic-ex-a': ['L = 5/(s(s+1)). ¿Cuánto vale el MG?', ['∞', '0 dB', '18 dB'], 0, 'La fase nunca llega a −180° a frecuencia finita.'],
 'ic-ex-c': ['T = s/(s² + s + 5). ¿Para qué ω no hay desfase?', ['√5', '5', '1'], 0, 'Parte real del denominador nula: 5 − ω² = 0.'],
 'ic-ex-de': ['Para un MF pedido con el «compensador mínimo», ¿qué pruebas primero?', ['Una ganancia', 'Un adelanto-atraso', 'Un PID'], 0, 'Una ganancia solo mueve el cruce, y a veces basta.'],
 'ic-ex-c1': ['Feedforward de seguimiento perfecto con H = 1:', ['F_{f} = 1/G', 'F_{f} = G', 'F_{f} = −G'], 0, 'De Y/R = G(C + F_{f})/(1 + GC) = 1.']
};
/* preguntas con números nuevos cada vez */
var GEN = {
 'ic-orden1': function () { var tau = pick([0.5, 1, 2, 4, 5]), K = pick([1, 2, 3]);
   return ['G = ' + K + '/(' + (tau === 1 ? '' : f(tau)) + 's + 1). ¿Cuánto tarda en asentarse (98 %)?', dist(f(4 * tau) + ' s', [f(tau) + ' s', f(2 * tau) + ' s', f(4 / tau) + ' s']), 0, 'Unos 4τ = 4·' + f(tau) + ' = ' + f(4 * tau) + ' s.']; },
 'ic-orden2': function () { var z = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), mp = 100 * Math.exp(-z * Math.PI / Math.sqrt(1 - z * z));
   return ['ζ = ' + f(z) + '. ¿Sobrepico Mp?', dist(f(mp, 1) + ' %', [f(100 * z, 1) + ' %', f(100 - 100 * z, 1) + ' %', f(mp / 2, 1) + ' %']), 0, 'Mp = e^{−ζπ/√(1−ζ²)} = ' + f(mp, 1) + ' %.']; },
 'ic-error': function () { var K = ri(2, 20), a = pick([1, 2, 4, 5]), kv = K / a;
   return ['L = ' + K + '/(s(s + ' + a + ')). Error ante rampa unitaria:', dist(f(1 / kv, 3), [f(kv, 3), '0', '∞']), 0, 'Kᵥ = ' + K + '/' + a + ' = ' + f(kv, 3) + ' → e = 1/Kᵥ = ' + f(1 / kv, 3) + '.']; },
 'ic-zn2': function () { var kcr = pick([4, 6, 8, 10, 12]), pcr = pick([2, 3, 3.6, 4, 6]);
   return ['K_{cr} = ' + kcr + ', P_{cr} = ' + f(pcr) + ' s. PID de Ziegler–Nichols:', dist('Kₚ = ' + f(0.6 * kcr) + ', Tᵢ = ' + f(pcr / 2) + ', T_{d} = ' + f(pcr / 8, 3), ['Kₚ = ' + f(0.5 * kcr) + ', Tᵢ = ' + f(pcr) + ', T_{d} = 0', 'Kₚ = ' + f(0.45 * kcr) + ', Tᵢ = ' + f(pcr / 1.2) + ', T_{d} = ' + f(pcr / 4, 3)]), 0, 'Tabla 8-2: 0,6K_{cr}, 0,5P_{cr} y 0,125P_{cr}.']; },
 'ic-polos': function () { var z = pick([0.5, 0.6, 0.7, 0.8]), wn = pick([2, 3, 4]), kp = 2 * z * wn - 1, ti = kp / (wn * wn);
   return ['Planta 1/(s + 1) con PI. Quieres ζ = ' + f(z) + ' y ωₙ = ' + wn + '. ¿Kₚ?', dist(f(kp, 2), [f(2 * z * wn, 2), f(kp / 2, 2), f(wn * wn, 2)]), 0, '1 + Kₚ = 2ζωₙ = ' + f(2 * z * wn) + ' → Kₚ = ' + f(kp, 2) + ' (y Tᵢ = ' + f(ti, 3) + ' s).']; },
 'ic-senoide': function () { var a = pick([1, 2, 5, 10]), w = a * pick([1, 2]), A = pick([1, 2, 3]), g = a / Math.sqrt(a * a + w * w), ph = Math.atan(w / a) * 180 / Math.PI;
   return ['Entra ' + A + '·sen(' + (w === 1 ? '' : w) + 't) en G = ' + a + '/(s + ' + a + '). ¿Amplitud de salida?', dist(f(A * g, 3), [f(A, 3), f(A * a / w, 3), f(A * g * g, 3)]), 0, '|G(j' + w + ')| = ' + a + '/√(' + (a * a) + ' + ' + (w * w) + ') = ' + f(g, 3) + ', fase −' + f(ph, 1) + '°.']; },
 'ic-margen-calc': function () { var K = pick([10, 20, 40, 80]), a = 2, t = (-a * a + Math.sqrt(a * a * a * a + 4 * K * K)) / 2, wc = Math.sqrt(t), mf = 90 - Math.atan(wc / a) * 180 / Math.PI;
   return ['L = ' + K + '/(s(s + 2)). ¿Margen de fase?', dist(f(mf, 0) + '°', [f(180 - mf, 0) + '°', f(mf / 2, 0) + '°', '90°']), 0, 'ω_{c} = ' + f(wc, 2) + ' rad/s y MF = 90° − arctan(ω_{c}/2) = ' + f(mf, 0) + '°.']; },
 'ic-adelanto': function () { var al = pick([0.1, 0.2, 0.25, 1 / 3, 0.5]), fm = Math.asin((1 - al) / (1 + al)) * 180 / Math.PI;
   return ['Adelanto con α = ' + f(al, 3) + '. ¿Fase máxima φ_{m}?', dist(f(fm, 1) + '°', [f(90 * (1 - al), 1) + '°', f(fm / 2, 1) + '°', f(fm + 20, 1) + '°']), 0, 'sen φ_{m} = (1 − α)/(1 + α) = ' + f((1 - al) / (1 + al), 3) + '.']; }
};
var L = [
 ['l-t1', 'T1', 'Sistemas controlados', 'tema-1.html', ['ic-lazo', 'ic-orden1', 'ic-orden2', 'ic-error']],
 ['l-t2', 'T2', 'El controlador PID y sus mejoras', 'tema-2.html', ['ic-pid', 'ic-windup', 'ic-patada', 'ic-discreto']],
 ['l-t3', 'T3', 'Sintonía del PID', 'tema-3.html', ['ic-zn1', 'ic-zn2', 'ic-rele', 'ic-polos']],
 ['l-t4', 'T4', 'Estructuras de control', 'tema-4.html', ['ic-ff', 'ic-cascada']],
 ['l-t5a', 'T5', 'Respuesta en frecuencia y Bode', 'frecuencia.html', ['ic-senoide', 'ic-bode', 'ic-bode-ej', 'ic-ancho']],
 ['l-t5b', 'T5', 'Márgenes y Nyquist', 'margenes.html', ['ic-margenes', 'ic-margen-calc', 'ic-nyquist']],
 ['l-t6', 'T6', 'Diseño en frecuencia', 'diseno.html', ['ic-adelanto', 'ic-atraso', 'ic-elegir']],
 ['l-ex', 'Examen', 'Examen de julio de 2026 resuelto', 'examenes.html', ['ic-ex-a', 'ic-ex-c', 'ic-ex-de', 'ic-ex-c1']]
];
var map = {}; (window.REELS || []).forEach(function (r) { map[r.id] = r; });
function copia(s) { var o = {}; for (var k in s) o[k] = s[k]; return o; }
window.LECCIONES = L.map(function (l) {
  var sc = [], stops = [], fin = [], partes = l[4].filter(function (id) { return map[id]; });
  sc.push({ t: 'title', kick: 'LECCIÓN · ' + l[1], text: l[2], sub: partes.length + ' partes · ' + partes.length + ' preguntas', d: 5,
    say: 'Lección: ' + l[2] + '. Son ' + partes.length + ' partes cortas, y al final de cada una te haré una pregunta para comprobar que lo has pillado. Vamos allá.' });
  partes.forEach(function (id, k) {
    var r = map[id], body = r.scenes.filter(function (s) { return s.t !== 'end'; }).map(copia), e = r.scenes.filter(function (s) { return s.t === 'end'; })[0];
    if (body[0] && body[0].t === 'title') body[0].kick = 'PARTE ' + (k + 1) + ' · ' + r.title;
    else body.unshift({ t: 'title', kick: 'PARTE ' + (k + 1), text: r.title, d: 3, say: 'Parte ' + (k + 1) + ': ' + r.title.replace(/[¿?]/g, '') + '.' });
    sc = sc.concat(body);
    if (e && e.items) fin.push(e.items[0]);
    var g = GEN[id], q = Q[id];
    if (g) { var q0 = g(); stops.push({ after: sc.length - 1, q: q0[0], o: q0[1], a: q0[2], why: q0[3], gen: (function (g) { return function () { var x = g(); return { q: x[0], o: x[1], a: x[2], why: x[3] }; }; })(g) }); }
    else if (q) stops.push({ after: sc.length - 1, q: q[0], o: q[1], a: q[2], why: q[3] });
  });
  sc.push({ t: 'end', items: fin.slice(0, 5), d: 8, say: 'Repasemos lo más importante de la lección. ' + fin.slice(0, 5).join('. ') + '. Si has fallado alguna pregunta, vuelve a esa parte o mira el tema completo.' });
  return { id: l[0], tema: l[1], title: l[2], link: l[3], scenes: sc, stops: stops, poster: 2 };
});
})();
