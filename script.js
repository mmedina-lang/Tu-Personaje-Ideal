const personajes = {
    bobEsponja: 0,
    aang: 0,
    batman: 0,
    bugsBunny: 0,
    homero: 0
};

const preguntas = [

{
pregunta:"¿Cómo te describen tus amigos?",
opciones:[
["Optimista y amigable","bobEsponja"],
["Tranquilo y espiritual","aang"],
["Serio y responsable","batman"],
["Divertido y bromista","bugsBunny"]
]
},

{
pregunta:"¿Qué harías un fin de semana?",
opciones:[
["Salir con amigos","bobEsponja"],
["Explorar la naturaleza","aang"],
["Entrenar o aprender algo","batman"],
["Descansar y comer","homero"]
]
},

{
pregunta:"¿Qué valoras más?",
opciones:[
["La amistad","bobEsponja"],
["La paz","aang"],
["La justicia","batman"],
["La diversión","bugsBunny"]
]
},

{
pregunta:"¿Cómo reaccionas ante un problema?",
opciones:[
["Mantengo una actitud positiva","bobEsponja"],
["Busco equilibrio","aang"],
["Analizo todo","batman"],
["Uso el humor","bugsBunny"]
]
},

{
pregunta:"¿Qué superpoder elegirías?",
opciones:[
["Hablar con todos","bobEsponja"],
["Controlar elementos","aang"],
["Ser mejor detective","batman"],
["Ser más astuto","bugsBunny"]
]
},

{
pregunta:"¿Qué comida prefieres?",
opciones:[
["Hamburguesas","bobEsponja"],
["Frutas","aang"],
["Comida saludable","batman"],
["Donas","homero"]
]
},

{
pregunta:"¿Cómo liderarías un equipo?",
opciones:[
["Motivando","bobEsponja"],
["Escuchando","aang"],
["Planificando","batman"],
["Relajadamente","homero"]
]
},

{
pregunta:"¿Cuál es tu mayor fortaleza?",
opciones:[
["Alegría","bobEsponja"],
["Sabiduría","aang"],
["Disciplina","batman"],
["Ingenio","bugsBunny"]
]
},

{
pregunta:"¿Qué actividad prefieres?",
opciones:[
["Ayudar personas","bobEsponja"],
["Meditar","aang"],
["Resolver misterios","batman"],
["Ver TV","homero"]
]
},

{
pregunta:"¿Cómo quieres ser recordado?",
opciones:[
["Por mi amistad","bobEsponja"],
["Por traer paz","aang"],
["Por proteger otros","batman"],
["Por hacer reír","bugsBunny"]
]
}

];

let preguntaActual = 0;

function iniciarQuiz(){

document.getElementById("inicio").classList.add("oculto");
document.getElementById("quiz").classList.remove("oculto");

mostrarPregunta();

}

function mostrarPregunta(){

const pregunta = preguntas[preguntaActual];

document.getElementById("contador").innerText =
`Pregunta ${preguntaActual+1} de ${preguntas.length}`;

document.getElementById("pregunta").innerText =
pregunta.pregunta;

let porcentaje =
(preguntaActual / preguntas.length) * 100;

document.getElementById("progresoBarra").style.width =
porcentaje + "%";

const opcionesDiv =
document.getElementById("opciones");

opcionesDiv.innerHTML = "";

pregunta.opciones.forEach(opcion=>{

const boton =
document.createElement("button");

boton.classList.add("opcion");

boton.innerText = opcion[0];

boton.onclick = ()=>seleccionarRespuesta(opcion[1]);

opcionesDiv.appendChild(boton);

});

}

function seleccionarRespuesta(personaje){

personajes[personaje]++;

preguntaActual++;

if(preguntaActual < preguntas.length){

mostrarPregunta();

}else{

mostrarResultado();

}

}

function mostrarResultado(){

document.getElementById("quiz").classList.add("oculto");
document.getElementById("resultado").classList.remove("oculto");

let ganador =
Object.keys(personajes).reduce((a,b)=>
personajes[a] > personajes[b] ? a : b
);

let nombre = "";
let descripcion = "";
let imagen = "";

switch(ganador){

case "bobEsponja":
nombre = "🧽 Bob Esponja";
descripcion =
"Eres optimista, amigable y siempre buscas ayudar a los demás.";
imagen =
"img/bobesponja.png";
break;

case "aang":
nombre = "🌪️ Aang";
descripcion =
"Eres tranquilo, equilibrado y siempre buscas hacer lo correcto.";
imagen =
"img/Aang_.png";
break;

case "batman":
nombre = "🦇 Batman";
descripcion =
"Eres disciplinado, inteligente y muy estratégico.";
imagen =
"img/batman.png";
break;

case "bugsBunny":
nombre = "🐰 Bugs Bunny";
descripcion =
"Eres ingenioso, divertido y siempre encuentras una salida.";
imagen =
"img/bugsbunny.png";
break;

case "homero":
nombre = "🍩 Homero Simpson";
descripcion =
"Disfrutas la vida, valoras a tu familia y buscas divertirte.";
imagen =
"img/homero.png";
break;

}

document.getElementById("nombrePersonaje").innerText =
nombre;

document.getElementById("descripcion").innerText =
descripcion;

document.getElementById("imagenPersonaje").src =
imagen;

document.getElementById("progresoBarra").style.width =
"100%";

}