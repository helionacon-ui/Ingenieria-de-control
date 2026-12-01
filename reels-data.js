/* Reels generados a partir del desarrollo teórico de cada tema. */
window.REELS = [
{
"id": "pid-1",
"tema": "Sistemas controlados",
"title": "Primer orden: la constante de tiempo",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Primer orden: la constante de tiempo",
"sub": "El sistema más simple tiene un solo polo, en s = −1/τ.",
"d": 6,
"cap": "El sistema más simple tiene un solo polo, en s = −1/τ."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El sistema más simple tiene un solo polo, en s = −1/τ.",
"Responde sin oscilar y su rapidez la da τ: a los τ segundos ha recorrido el 63 % del camino, y…",
"Un depósito que se llena o un horno que se calienta se comportan así."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El sistema más simple tiene un solo polo, en s = −1/τ.",
"Responde sin oscilar y su rapidez la da τ: a los τ segundos ha recorrido el 63 % del…",
"Un depósito que se llena o un horno que se calienta se comportan así."
],
"d": 7
}
]
},
{
"id": "pid-2",
"tema": "Sistemas controlados",
"title": "Segundo orden: amortiguamiento y oscilación",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Segundo orden: amortiguamiento y oscilación",
"sub": "Con dos polos aparece la oscilación.",
"d": 6,
"cap": "Con dos polos aparece la oscilación."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con dos polos aparece la oscilación.",
"Si los polos son complejos, s = −ζω n ± jω d , la respuesta se pasa de la consigna y oscila.",
"El amortiguamiento ζ (entre 0 y 1) fija cuánto oscila: con ζ pequeño, mucho."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Con dos polos aparece la oscilación.",
"Si los polos son complejos, s = −ζω n ± jω d , la respuesta se pasa de la consigna y…",
"El amortiguamiento ζ (entre 0 y 1) fija cuánto oscila: con ζ pequeño, mucho."
],
"d": 7
}
]
},
{
"id": "pid-3",
"tema": "Sistemas controlados",
"title": "Error permanente: el tipo del sistema",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Error permanente: el tipo del sistema",
"sub": "Cuenta los integradores del lazo abierto, es decir, los factores 1/s: ese número es el tipo .",
"d": 6,
"cap": "Cuenta los integradores del lazo abierto, es decir, los factores 1/s: ese número es el tipo ."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cuenta los integradores del lazo abierto, es decir, los factores 1/s: ese número es el tipo .",
"Un tipo 0 sigue un escalón con error 1/(1+K p ), y una rampa no la puede seguir.",
"Un tipo 1 sigue el escalón sin error y la rampa con error 1/K v ."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Cuenta los integradores del lazo abierto, es decir, los factores 1/s: ese número es el…",
"Un tipo 0 sigue un escalón con error 1/(1+K p ), y una rampa no la puede seguir.",
"Un tipo 1 sigue el escalón sin error y la rampa con error 1/K v ."
],
"d": 7
}
]
},
{
"id": "pid-4",
"tema": "Sistemas controlados",
"title": "Windup: integral + actuador saturado",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Windup: integral + actuador saturado",
"sub": "El actuador tiene límites: una válvula no se abre más del 100 %.",
"d": 6,
"cap": "El actuador tiene límites: una válvula no se abre más del 100 %."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El actuador tiene límites: una válvula no se abre más del 100 %.",
"Si la señal de control se satura, el error baja más despacio de lo que el controlador espera…",
"Cuando la salida por fin llega a la consigna, la integral está «cargada» y empuja de más…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El actuador tiene límites: una válvula no se abre más del 100 %.",
"Si la señal de control se satura, el error baja más despacio de lo que el controlador…",
"Cuando la salida por fin llega a la consigna, la integral está «cargada» y empuja de…"
],
"d": 7
}
]
},
{
"id": "pid-5",
"tema": "Sistemas controlados",
"title": "Setpoint en escalón: la patada derivativa",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Setpoint en escalón: la patada derivativa",
"sub": "Si la D actúa sobre el error e = r − y, un escalón en r produce una derivada enorme: un pico brutal en la señal de…",
"d": 6,
"cap": "Si la D actúa sobre el error e = r − y, un escalón en r produce una derivada enorme: un pico brutal en la señal de control."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Si la D actúa sobre el error e = r − y, un escalón en r produce una derivada enorme: un pico…",
"Ogata lo llama «patada en el punto de consigna».",
"La P también da un salto brusco."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Si la D actúa sobre el error e = r − y, un escalón en r produce una derivada enorme: un…",
"Ogata lo llama «patada en el punto de consigna».",
"La P también da un salto brusco."
],
"d": 7
}
]
},
{
"id": "pid-6",
"tema": "Sistemas controlados",
"title": "ZN en lazo abierto: la curva de reacción",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "ZN en lazo abierto: la curva de reacción",
"sub": "Se aplica un escalón a la planta sin controlador y se dibuja la tangente en el punto de inflexión de la curva en S.",
"d": 6,
"cap": "Se aplica un escalón a la planta sin controlador y se dibuja la tangente en el punto de inflexión de la curva en S."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Se aplica un escalón a la planta sin controlador y se dibuja la tangente en el punto de…",
"Donde la tangente corta el 0 está el retardo aparente L; donde alcanza el valor final, L + T.",
"Sirve cuando la respuesta no oscila y la planta no tiene integradores."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Se aplica un escalón a la planta sin controlador y se dibuja la tangente en el punto de…",
"Donde la tangente corta el 0 está el retardo aparente L; donde alcanza el valor final…",
"Sirve cuando la respuesta no oscila y la planta no tiene integradores."
],
"d": 7
}
]
},
{
"id": "pid-7",
"tema": "Sistemas controlados",
"title": "ZN en lazo cerrado: la ganancia crítica",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "ZN en lazo cerrado: la ganancia crítica",
"sub": "Con solo acción P, se sube K p hasta que la salida oscila de forma sostenida: esa es la ganancia crítica K cr , y el…",
"d": 6,
"cap": "Con solo acción P, se sube K p hasta que la salida oscila de forma sostenida: esa es la ganancia crítica K cr , y el periodo de la oscilación es P cr…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con solo acción P, se sube K p hasta que la salida oscila de forma sostenida: esa es la…",
"Sobre el papel, K cr sale del criterio de Routh (la fila que se anula) y la frecuencia, de la…",
"Para 1/(s+1)³ se obtiene K cr = 8 y ω cr = √3 rad/s, así que P cr = 3,63 s."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Con solo acción P, se sube K p hasta que la salida oscila de forma sostenida: esa es la…",
"Sobre el papel, K cr sale del criterio de Routh (la fila que se anula) y la frecuencia…",
"Para 1/(s+1)³ se obtiene K cr = 8 y ω cr = √3 rad/s, así que P cr = 3,63 s."
],
"d": 7
}
]
},
{
"id": "pid-8",
"tema": "Sistemas controlados",
"title": "Método del relé",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Método del relé",
"sub": "Llevar una planta real al borde de la inestabilidad es arriesgado. Åström y Hägglund propusieron cambiar el controlador…",
"d": 6,
"cap": "Llevar una planta real al borde de la inestabilidad es arriesgado. Åström y Hägglund propusieron cambiar el controlador por un relé , un interruptor…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Llevar una planta real al borde de la inestabilidad es arriesgado. Åström y Hägglund…",
"El lazo entra solo en un ciclo límite de amplitud pequeña y controlada, justo en la frecuencia…",
"Midiendo su amplitud a y su periodo se obtiene K u ≈ 4d/(πa)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Llevar una planta real al borde de la inestabilidad es arriesgado. Åström y Hägglund…",
"El lazo entra solo en un ciclo límite de amplitud pequeña y controlada, justo en la…",
"Midiendo su amplitud a y su periodo se obtiene K u ≈ 4d/(πa)."
],
"d": 7
}
]
},
{
"id": "pid-9",
"tema": "Sistemas controlados",
"title": "Asignación de polos (PI a una planta de primer…",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Asignación de polos (PI a una planta de primer orden)",
"sub": "Aquí no se ensaya nada: se calcula.",
"d": 6,
"cap": "Aquí no se ensaya nada: se calcula."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Aquí no se ensaya nada: se calcula.",
"Con G = K/(τs+1) y un PI, el lazo cerrado es de segundo orden.",
"Del sobrepico pedido sacas ζ, del tiempo de establecimiento sacas ω n , e igualas coeficientes…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Aquí no se ensaya nada: se calcula.",
"Con G = K/(τs+1) y un PI, el lazo cerrado es de segundo orden.",
"Del sobrepico pedido sacas ζ, del tiempo de establecimiento sacas ω n , e igualas…"
],
"d": 7
}
]
},
{
"id": "pid-10",
"tema": "Sistemas controlados",
"title": "Feedforward",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Feedforward",
"sub": "Con y = G p ·u + G d ·d, para que d no llegue a y hay que imponer G p ·G ff + G d = 0.",
"d": 6,
"cap": "Con y = G p ·u + G d ·d, para que d no llegue a y hay que imponer G p ·G ff + G d = 0."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Con y = G p ·u + G d ·d, para que d no llegue a y hay que imponer G p ·G ff + G d = 0.",
"Feedforward y feedback van juntos: el primero corrige rápido lo que se mide y el segundo…",
"Si G p tiene más retardo que G d , la inversa exacta no es realizable y se usa solo la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Con y = G p ·u + G d ·d, para que d no llegue a y hay que imponer G p ·G ff + G d = 0.",
"Feedforward y feedback van juntos: el primero corrige rápido lo que se mide y el…",
"Si G p tiene más retardo que G d , la inversa exacta no es realizable y se usa solo la…"
],
"d": 7
}
]
},
{
"id": "pid-11",
"tema": "Sistemas controlados",
"title": "Cascada",
"link": "pid.html",
"scenes": [
{
"t": "title",
"kick": "Sistemas controlados",
"text": "Cascada",
"sub": "Dos lazos anidados.",
"d": 6,
"cap": "Dos lazos anidados."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Dos lazos anidados.",
"El controlador primario mide la variable principal y le da la consigna al secundario, que…",
"Por ejemplo, la temperatura fija la consigna de caudal y el lazo de caudal mueve la válvula."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Dos lazos anidados.",
"El controlador primario mide la variable principal y le da la consigna al secundario…",
"Por ejemplo, la temperatura fija la consigna de caudal y el lazo de caudal mueve la…"
],
"d": 7
}
]
},
{
"id": "frecuencia-1",
"tema": "Respuesta en…",
"title": "La senoide de entrada y la de salida",
"link": "frecuencia.html",
"scenes": [
{
"t": "title",
"kick": "Respuesta en…",
"text": "La senoide de entrada y la de salida",
"sub": "Un sistema lineal estable devuelve una senoide de la misma frecuencia .",
"d": 6,
"cap": "Un sistema lineal estable devuelve una senoide de la misma frecuencia ."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Un sistema lineal estable devuelve una senoide de la misma frecuencia .",
"Solo cambian la amplitud, multiplicada por |G(jω)|, y la fase, desplazada ∠G(jω).",
"Para calcularlo: sustituye s = jω, calcula el módulo (raíz de real² + imaginaria²) y el…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un sistema lineal estable devuelve una senoide de la misma frecuencia .",
"Solo cambian la amplitud, multiplicada por |G(jω)|, y la fase, desplazada ∠G(jω).",
"Para calcularlo: sustituye s = jω, calcula el módulo (raíz de real² + imaginaria²) y el…"
],
"d": 7
}
]
},
{
"id": "frecuencia-2",
"tema": "Respuesta en…",
"title": "Bode y márgenes",
"link": "frecuencia.html",
"scenes": [
{
"t": "title",
"kick": "Respuesta en…",
"text": "Bode y márgenes",
"sub": "El Bode dibuja |G(jω)| en dB y ∠G(jω) en grados, con ω en escala logarítmica.",
"d": 6,
"cap": "El Bode dibuja |G(jω)| en dB y ∠G(jω) en grados, con ω en escala logarítmica."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El Bode dibuja |G(jω)| en dB y ∠G(jω) en grados, con ω en escala logarítmica.",
"Cada polo resta 20 dB/década y 90°; cada cero los suma; un integrador 1/s es una recta de −20…",
"Los márgenes miden lo lejos que está el lazo de la inestabilidad."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El Bode dibuja |G(jω)| en dB y ∠G(jω) en grados, con ω en escala logarítmica.",
"Cada polo resta 20 dB/década y 90°; cada cero los suma; un integrador 1/s es una recta…",
"Los márgenes miden lo lejos que está el lazo de la inestabilidad."
],
"d": 7
}
]
},
{
"id": "frecuencia-3",
"tema": "Respuesta en…",
"title": "Nyquist",
"link": "frecuencia.html",
"scenes": [
{
"t": "title",
"kick": "Respuesta en…",
"text": "Nyquist",
"sub": "Nyquist dibuja L(jω) en el plano complejo (la flecha del T0, para todas las frecuencias) y cuenta las vueltas alrededor…",
"d": 6,
"cap": "Nyquist dibuja L(jω) en el plano complejo (la flecha del T0, para todas las frecuencias) y cuenta las vueltas alrededor del punto −1."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Nyquist dibuja L(jω) en el plano complejo (la flecha del T0, para todas las frecuencias) y…",
"Si el lazo abierto es estable, el cerrado es estable cuando la curva no rodea −1.",
"El MG es la inversa de lo que mide el corte con el eje real negativo; el MF, el ángulo donde…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Nyquist dibuja L(jω) en el plano complejo (la flecha del T0, para todas las…",
"Si el lazo abierto es estable, el cerrado es estable cuando la curva no rodea −1.",
"El MG es la inversa de lo que mide el corte con el eje real negativo; el MF, el ángulo…"
],
"d": 7
}
]
},
{
"id": "bode-1",
"tema": "Diagrama de Bode a…",
"title": "Diagrama de Bode a mano, paso a paso en 30 s",
"link": "bode.html",
"scenes": [
{
"t": "title",
"kick": "Diagrama de Bode a…",
"text": "Diagrama de Bode a mano, paso a paso en 30 s",
"sub": "El Bode son dos gráficas que comparten el eje horizontal, la frecuencia ω en escala logarítmica (cada marca es ×10, una…",
"d": 6,
"cap": "El Bode son dos gráficas que comparten el eje horizontal, la frecuencia ω en escala logarítmica (cada marca es ×10, una década )."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El Bode son dos gráficas que comparten el eje horizontal, la frecuencia ω en escala…",
"Arriba, cuánto amplifica el sistema, en decibelios: 20·log|G(jω)|.",
"Abajo, cuánto retrasa, en grados: ∠G(jω)."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El Bode son dos gráficas que comparten el eje horizontal, la frecuencia ω en escala…",
"Arriba, cuánto amplifica el sistema, en decibelios: 20·log|G(jω)|.",
"Abajo, cuánto retrasa, en grados: ∠G(jω)."
],
"d": 7
}
]
},
{
"id": "bode-3",
"tema": "Diagrama de Bode a…",
"title": "La receta",
"link": "bode.html",
"scenes": [
{
"t": "title",
"kick": "Diagrama de Bode a…",
"text": "La receta",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Pon G(jω) en forma de Bode. Saca factor común en cada paréntesis para que quede…",
"Ordena las esquinas (los 1/T y los ω_{n}) de menor a mayor y márcalas en el eje.",
"Recta de baja frecuencia: 20log K_{B}-20Nlogω. Con N integradores tiene pendiente -20N dB/déc…",
"En cada esquina cambia la pendiente: −20 dB/déc por cada polo, +20 por cada cero, −40 por cada…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Pon G(jω) en forma de Bode. Saca factor común en cada paréntesis para que quede…",
"Ordena las esquinas (los 1/T y los ω_{n}) de menor a mayor y márcalas en el eje.",
"Recta de baja frecuencia: 20log K_{B}-20Nlogω. Con N integradores tiene pendiente -20N…"
],
"d": 7
}
]
},
{
"id": "bode-4",
"tema": "Diagrama de Bode a…",
"title": "Ejemplo resuelto clásico",
"link": "bode.html",
"scenes": [
{
"t": "title",
"kick": "Diagrama de Bode a…",
"text": "Ejemplo resuelto clásico",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "text",
"head": "G(s)=(20s(1+s))/((2+0,6s+0,5s^{2})(10+s))",
"body": "Forma de Bode.",
"d": 8,
"cap": "La demostración completa está en el tema."
}
]
},
{
"id": "bode-5",
"tema": "Diagrama de Bode a…",
"title": "Resonancia del factor de segundo orden",
"link": "bode.html",
"scenes": [
{
"t": "title",
"kick": "Diagrama de Bode a…",
"text": "Resonancia del factor de segundo orden",
"sub": "Es lo que más se olvida al dibujar a mano.",
"d": 6,
"cap": "Es lo que más se olvida al dibujar a mano."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Es lo que más se olvida al dibujar a mano.",
"Si ζ es pequeño, la curva real sube muy por encima de la asíntota justo antes de ω_{n}.",
"El pico vale M_{r}=1/(2ζ√(1-ζ^{2})) (en veces, no en dB) y aparece en ω_{r}=ω_{n}√(1-2ζ^{2})…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Errores típicos al dibujar el Bode No normalizar. El polo 1/(s+2) no empieza en 0 dB: es 0,5/(1+s/2), así que aporta −6 dB a la ganancia. Situar mal la recta del integrador. Pasa por 20log K_{B} en ω = 1, no…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"Es lo que más se olvida al dibujar a mano.",
"Si ζ es pequeño, la curva real sube muy por encima de la asíntota justo antes de ω_{n}.",
"El pico vale M_{r}=1/(2ζ√(1-ζ^{2})) (en veces, no en dB) y aparece en…"
],
"d": 7
}
]
},
{
"id": "nyquist-1",
"tema": "Diagrama de Nyquist a…",
"title": "Diagrama de Nyquist a mano, paso a paso en 30 s",
"link": "nyquist.html",
"scenes": [
{
"t": "title",
"kick": "Diagrama de Nyquist a…",
"text": "Diagrama de Nyquist a mano, paso a paso en 30 s",
"sub": "El Bode dibuja el módulo y la fase por separado.",
"d": 6,
"cap": "El Bode dibuja el módulo y la fase por separado."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"El Bode dibuja el módulo y la fase por separado.",
"El Nyquist (también llamado diagrama polar ) dibuja la misma información en una sola curva …",
"La curva es el camino que recorre la punta de esa flecha cuando ω va de 0 a ∞."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"El Bode dibuja el módulo y la fase por separado.",
"El Nyquist (también llamado diagrama polar ) dibuja la misma información en una sola…",
"La curva es el camino que recorre la punta de esa flecha cuando ω va de 0 a ∞."
],
"d": 7
}
]
},
{
"id": "nyquist-2",
"tema": "Diagrama de Nyquist a…",
"title": "La receta",
"link": "nyquist.html",
"scenes": [
{
"t": "title",
"kick": "Diagrama de Nyquist a…",
"text": "La receta",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Inicio (ω → 0⁺). Depende del tipo. Tipo 0: empieza en el eje real positivo, en K_{B}. Tipo 1…",
"Final (ω → ∞). Si hay más polos que ceros, acaba en el origen llegando con ángulo -90(n-m)°…",
"Separa parte real e imaginaria. Multiplica el denominador, sustituye s = jω y agrupa…",
"Corte con el eje real negativo: Im G = 0 da ω_{180}; el valor de Re en ese punto da el MG…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Ejemplo completo: G(s)=K/(s(s+1)(0,5s+1)) con K = 5 (Ogata 7-27) el…",
"body": "Denominador en jω: jω(1+jω)(1+0,5jω)=-1,5ω^{2}+j(ω-0,5ω^{3}).",
"d": 8,
"cap": "La demostración completa está en el tema."
},
{
"t": "end",
"items": [
"Inicio (ω → 0⁺). Depende del tipo. Tipo 0: empieza en el eje real positivo, en K_{B}.…",
"Final (ω → ∞). Si hay más polos que ceros, acaba en el origen llegando con ángulo…",
"Separa parte real e imaginaria. Multiplica el denominador, sustituye s = jω y agrupa…"
],
"d": 7
}
]
},
{
"id": "nyquist-3",
"tema": "Diagrama de Nyquist a…",
"title": "Diagramas polares que tienes que saber de…",
"link": "nyquist.html",
"scenes": [
{
"t": "title",
"kick": "Diagrama de Nyquist a…",
"text": "Diagramas polares que tienes que saber de memoria",
"sub": "1/(1+jω T) Semicircunferencia de centro 0,5 y radio 0,5 por debajo del eje real: empieza en 1 (ω = 0), pasa por 0,5 −…",
"d": 6,
"cap": "1/(1+jω T) Semicircunferencia de centro 0,5 y radio 0,5 por debajo del eje real: empieza en 1 (ω = 0), pasa por 0,5 − 0,5j en la esquina y llega al…"
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"1/(1+jω T) Semicircunferencia de centro 0,5 y radio 0,5 por debajo del eje real: empieza en 1…",
"K/jω Todo el semieje imaginario negativo: viene de −j∞ y llega al origen.",
"Fase constante −90°."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Errores típicos con Nyquist Contar las vueltas solo con la rama ω > 0. El criterio usa la curva completa : la rama positiva, su simétrica y el arco infinito de los integradores. Olvidar P. Si G(s) tiene un…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"1/(1+jω T) Semicircunferencia de centro 0,5 y radio 0,5 por debajo del eje real…",
"K/jω Todo el semieje imaginario negativo: viene de −j∞ y llega al origen.",
"Fase constante −90°."
],
"d": 7
}
]
},
{
"id": "margenes-1",
"tema": "Margen de fase y…",
"title": "Margen de fase y margen de ganancia en 30 s",
"link": "margenes.html",
"scenes": [
{
"t": "title",
"kick": "Margen de fase y…",
"text": "Margen de fase y margen de ganancia en 30 s",
"sub": "Un lazo cerrado está al borde de oscilar cuando, en alguna frecuencia, la señal da la vuelta completa al lazo con la…",
"d": 6,
"cap": "Un lazo cerrado está al borde de oscilar cuando, en alguna frecuencia, la señal da la vuelta completa al lazo con la misma amplitud (|L| = 1) y dada…"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"Margen de fase: en la frecuencia donde |L| = 1, cuántos grados más de retraso aguantaría el…",
"Margen de ganancia: en la frecuencia donde la fase vale −180°, cuántas veces (o cuántos dB)…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Un lazo cerrado está al borde de oscilar cuando, en alguna frecuencia, la señal da la…",
"Margen de fase: en la frecuencia donde |L| = 1, cuántos grados más de retraso…",
"Margen de ganancia: en la frecuencia donde la fase vale −180°, cuántas veces (o cuántos…"
],
"d": 7
}
]
},
{
"id": "margenes-2",
"tema": "Margen de fase y…",
"title": "¿Por qué el 1 y el −180°?",
"link": "margenes.html",
"scenes": [
{
"t": "title",
"kick": "Margen de fase y…",
"text": "¿Por qué el 1 y el −180°?",
"sub": "Con realimentación unitaria (H = 1), el lazo cerrado tiene la ecuación característica 1 + L(s) = 0 , donde L(s) =…",
"d": 6,
"cap": "Con realimentación unitaria (H = 1), el lazo cerrado tiene la ecuación característica 1 + L(s) = 0 , donde L(s) = G(s)H(s)."
},
{
"t": "tex",
"label": "La fórmula clave",
"tex": [
"1+L(j\\omega)=0 \\;\\Longleftrightarrow\\; L(j\\omega)=-1=1\\cdot e^{-j180^\\circ}"
],
"alt": "1+L(jω)=0 Longleftrightarrow L(jω)=-1=1· e^{-j180^{°}}",
"note": "Con realimentación unitaria (H = 1), el lazo cerrado tiene la ecuación característica 1 + L(s) = 0 , donde L(s) = G(s)H(s).",
"d": 9,
"cap": "Apúntatela: es la que más se usa en los ejercicios."
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"|L| = 1 (0 dB). La señal que da la vuelta al lazo vuelve con el mismo tamaño que tenía. Si…",
"∠L = −180°. La señal vuelve en contrafase. La realimentación resta, pero si L = −1 la resta se…",
"MF = 180° + ∠L(jω c ). Si en ω c la fase vale −131°, la distancia angular hasta −180° es 49°.…",
"MG = 1/|L(jω 180 )|. En ω 180 el punto cae sobre el eje real negativo, en −|L|. Hay que…"
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"1+L(jω)=0 Longleftrightarrow L(jω)=-1=1· e^{-j180^{°}}",
"Con realimentación unitaria (H = 1), el lazo cerrado tiene la ecuación característica 1…",
"|L| = 1 (0 dB). La señal que da la vuelta al lazo vuelve con el mismo tamaño que tenía.…"
],
"d": 7
}
]
},
{
"id": "margenes-4",
"tema": "Margen de fase y…",
"title": "Cómo se calculan sin gráfica",
"link": "margenes.html",
"scenes": [
{
"t": "title",
"kick": "Margen de fase y…",
"text": "Cómo se calculan sin gráfica",
"sub": "",
"d": 6,
"cap": ""
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"ω c : iguala el módulo a 1 y eleva al cuadrado para quitar las raíces. Con t=ω^{2} suele…",
"Fase en ω c : suma los ángulos factor a factor: -90^{°}-arctan(6,17/2)=-162^{°}. Así MF = 18°…",
"ω 180 : separa la parte real e imaginaria del denominador y haz Im = 0 . Ejemplo con…",
"MG: evalúa el módulo en ω 180 : |G|=5/(7·6)=0,119⇒ MG=18,5 dB."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "text",
"head": "Cuidado",
"body": "Casos especiales que suelen preguntar Orden 1 o 2 sin retardo: la fase nunca llega a −180°, así que MG = ∞ . Pasa con 30/(s+1)², 40/(s(s+2)) y el alerón de 2024. |G| < 1 a todas las frecuencias: no hay ω c y…",
"d": 9,
"cap": "Es de los errores que más puntos cuestan."
},
{
"t": "end",
"items": [
"ω c : iguala el módulo a 1 y eleva al cuadrado para quitar las raíces. Con t=ω^{2}…",
"Fase en ω c : suma los ángulos factor a factor: -90^{°}-arctan(6,17/2)=-162^{°}. Así MF…",
"ω 180 : separa la parte real e imaginaria del denominador y haz Im = 0 . Ejemplo con…"
],
"d": 7
}
]
},
{
"id": "margenes-5",
"tema": "Margen de fase y…",
"title": "Qué dice el MF sobre la respuesta temporal",
"link": "margenes.html",
"scenes": [
{
"t": "title",
"kick": "Margen de fase y…",
"text": "Qué dice el MF sobre la respuesta temporal",
"sub": "Para un lazo cerrado de segundo orden, el MF fija el amortiguamiento y, con él, el sobrepico.",
"d": 6,
"cap": "Para un lazo cerrado de segundo orden, el MF fija el amortiguamiento y, con él, el sobrepico."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Para un lazo cerrado de segundo orden, el MF fija el amortiguamiento y, con él, el sobrepico.",
"Una regla práctica es ζ ≈ MF/100 , con el MF en grados; vale para MF de hasta unos 60°.",
"Es una aproximación: el sobrepico exacto sale de ζ, no directamente del MF."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Para un lazo cerrado de segundo orden, el MF fija el amortiguamiento y, con él, el…",
"Una regla práctica es ζ ≈ MF/100 , con el MF en grados; vale para MF de hasta unos 60°.",
"Es una aproximación: el sobrepico exacto sale de ζ, no directamente del MF."
],
"d": 7
}
]
},
{
"id": "margenes-6",
"tema": "Margen de fase y…",
"title": "Generador de ejercicios con corrección",
"link": "margenes.html",
"scenes": [
{
"t": "title",
"kick": "Margen de fase y…",
"text": "Generador de ejercicios con corrección",
"sub": "Cada vez que pulsas «Nuevo» sale una G(s) distinta.",
"d": 6,
"cap": "Cada vez que pulsas «Nuevo» sale una G(s) distinta."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Cada vez que pulsas «Nuevo» sale una G(s) distinta.",
"Calcula ω c , MF, ω 180 y MG a mano (escribe «inf» si es infinito) y comprueba.",
"Si fallas, te enseña la solución con el método de la guía."
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Cada vez que pulsas «Nuevo» sale una G(s) distinta.",
"Calcula ω c , MF, ω 180 y MG a mano (escribe «inf» si es infinito) y comprueba.",
"Si fallas, te enseña la solución con el método de la guía."
],
"d": 7
}
]
},
{
"id": "diseno-1",
"tema": "Diseño en frecuencia",
"title": "Diseña tu adelanto",
"link": "diseno.html",
"scenes": [
{
"t": "title",
"kick": "Diseño en frecuencia",
"text": "Diseña tu adelanto",
"sub": "Mueve α (cuánta fase aporta) y ω m (dónde la aporta).",
"d": 6,
"cap": "Mueve α (cuánta fase aporta) y ω m (dónde la aporta)."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Mueve α (cuánta fase aporta) y ω m (dónde la aporta).",
"La fase máxima φ m se coloca en ω m .",
"El truco del procedimiento es poner ω m justo en la nueva frecuencia de cruce, que no es la…"
],
"d": 11,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Mueve α (cuánta fase aporta) y ω m (dónde la aporta).",
"La fase máxima φ m se coloca en ω m .",
"El truco del procedimiento es poner ω m justo en la nueva frecuencia de cruce, que no…"
],
"d": 7
}
]
},
{
"id": "diseno-2",
"tema": "Diseño en frecuencia",
"title": "Diseña tu atraso",
"link": "diseno.html",
"scenes": [
{
"t": "title",
"kick": "Diseño en frecuencia",
"text": "Diseña tu atraso",
"sub": "Mueve β (cuánto baja la ganancia en alta frecuencia: 20·log β dB) y la posición del cero 1/T.",
"d": 6,
"cap": "Mueve β (cuánto baja la ganancia en alta frecuencia: 20·log β dB) y la posición del cero 1/T."
},
{
"t": "steps",
"head": "En pocas ideas",
"items": [
"Mueve β (cuánto baja la ganancia en alta frecuencia: 20·log β dB) y la posición del cero 1/T.",
"La regla del Ogata pone el cero una década por debajo del nuevo cruce, para que el retardo de…"
],
"d": 9,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"Mueve β (cuánto baja la ganancia en alta frecuencia: 20·log β dB) y la posición del…",
"La regla del Ogata pone el cero una década por debajo del nuevo cruce, para que el…"
],
"d": 7
}
]
},
{
"id": "diseno-3",
"tema": "Diseño en frecuencia",
"title": "El procedimiento, como en el Ogata",
"link": "diseno.html",
"scenes": [
{
"t": "title",
"kick": "Diseño en frecuencia",
"text": "El procedimiento, como en el Ogata",
"sub": "¿Cuál elegir?",
"d": 6,
"cap": "¿Cuál elegir?"
},
{
"t": "steps",
"head": "Paso a paso",
"items": [
"K para el error: K v = 2K = 20 → K = 10, G₁ = 40/(s(s+2)).",
"MF de G₁: ω c = 6,2 rad/s, MF ≈ 18°.",
"φ m = 50° − 18° + 5° = 37°.",
"α = (1 − sen 37°)/(1 + sen 37°) ≈ 0,24."
],
"d": 13,
"cap": "Léelo una vez y explícalo con tus palabras: así se queda."
},
{
"t": "end",
"items": [
"¿Cuál elegir?",
"K para el error: K v = 2K = 20 → K = 10, G₁ = 40/(s(s+2)).",
"MF de G₁: ω c = 6,2 rad/s, MF ≈ 18°."
],
"d": 7
}
]
}
];
