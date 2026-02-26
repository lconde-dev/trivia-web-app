/*Autor: Juan Pablo Benitez
Numero de estudiante: 324592
Autor: Lucas Conde 
Numero de estudiante: 340100*/


window.addEventListener("load",function(){
    if (confirm("¿Desea cargar datos?")){
        cargarDatos()
    }
    inicio()
})


window.addEventListener("load",displayseccion1)

let miSistema = new Sistema

//variables usadas en la funcion siguientePregunta.
let preguntasHechas = []
let cant=0
let primerPregunta=""

function inicio(){
    //Eventos de botones.
    document.getElementById("linkGeneral").addEventListener("click",displayDescipcion)
    document.getElementById("linkGestion").addEventListener("click",displayGestion)
    document.getElementById("linkJugar").addEventListener("click",displayjugar)
    document.getElementById("idAgregar").addEventListener("click",agregarTema)
    document.getElementById("idAltaDePreguntas").addEventListener("click",altaDePreguntas)
    document.getElementById("OrdenCreciente").addEventListener("change", function() {
        agregarEnTabla()
    })
    document.getElementById("OrdenDecreciente").addEventListener("change", function() {
        agregarEnTabla()
    })
    document.getElementById("jugarButton").addEventListener("click",jugar)
    document.getElementById("botonAyuda").addEventListener("click",ayuda)
    document.getElementById("jugarButton").addEventListener("click", function() {
        let form= document.getElementById("formularioTemasJugar")
        if(form.reportValidity()){
            let elemento = document.querySelectorAll('#TemaElegir, #nivelJuego, #jugarButton')
            elemento.forEach(function(elemento) {
            elemento.classList.add("deshabilitar")
            elemento.disabled = true
        })
        }
    })
    document.getElementById("idDeTerminar").addEventListener("click", function() {
        let elemento = document.querySelectorAll("#TemaElegir, #nivelJuego, #jugarButton")
        elemento.forEach(function(elemento) {
          elemento.classList.remove("deshabilitar")
          elemento.disabled = false
        })
        let jugar2= document.getElementById("jugar2")
        jugar2.style.display= "none"
    })
    document.getElementById("idDeTerminar").addEventListener("click", limpiar)
    
    
}

function cargarDatos(){
    for (let i = 0; i < preguntas.length; i++) {
        if (! miSistema.yaExiste(preguntas[i].tema.nombre)){
            let nombre= preguntas[i].tema.nombre
            let descripcion= preguntas[i].tema.descripcion
            let tema = new Tema (nombre, descripcion)
            let temaNuevo = tema.temaNuevo()
            miSistema.agregarTema(tema)
            enLista(temaNuevo)
            enLista2(temaNuevo)
            contador()
            agregarEnSelect(tema)
            promedioPreguntasTema()
        }
        if(! miSistema.yaExistePregunta(preguntas)){
            let respuestasIncorrectasString= preguntas[i].respuestasIncorrectas.join(", ")
            let pregunta = new Preguntas (preguntas[i].tema.nombre, preguntas[i].nivel, preguntas[i].texto, preguntas[i].respuestaCorrecta, respuestasIncorrectasString )
            miSistema.agregarPregunta(pregunta)
            contadorPreguntas()
            enLista3(pregunta)
            promedioPreguntasTema()
            agregarEnTabla(pregunta)
            agregarEnSelect2(pregunta)
        }    

    }
    
    
}

//Funciones de muestra de secciones.
function displayseccion1(){
    let descripcion= document.getElementById("general")
    let gestion = document.getElementById("Admin")
    let jugar = document.getElementById("Jugar")
    let jugar2= document.getElementById("jugar2")
    descripcion.style.display= "none"
    gestion.style.display= "none"
    jugar.style.display= "none"
    jugar2.style.display= "none"
}
function displayDescipcion (){
    let descripcion= document.getElementById("general")
    let gestion = document.getElementById("Admin")
    let jugar = document.getElementById("Jugar")
    descripcion.style.display= "block"
    gestion.style.display= "none"
    jugar.style.display= "none"
}
function displayGestion (){
    let descripcion= document.getElementById("general")
    let gestion = document.getElementById("Admin")
    let jugar = document.getElementById("Jugar")
    descripcion.style.display= "none"
    gestion.style.display= "block"
    jugar.style.display= "none"
}
function displayjugar (){
    let descripcion= document.getElementById("general")
    let gestion = document.getElementById("Admin")
    let jugar = document.getElementById("Jugar")
    descripcion.style.display= "none"
    gestion.style.display= "none"
    jugar.style.display= "block"
}

//Área de agregar tema.
function agregarTema(){
    let form= document.getElementById("idFormTema")
    if (form.reportValidity()){
        let nombre= document.getElementById("Nombre").value
        let descripcion= document.getElementById("descripción").value
        if (miSistema.yaExiste(nombre)) {
           alert("Tema ya ingresado.")
        }else{
            let tema = new Tema(nombre, descripcion)
            let temaNuevo=tema.temaNuevo()
            enLista(temaNuevo)
            enLista2(temaNuevo)
            miSistema.agregarTema(tema)
            contador()
            agregarEnSelect(tema)
            promedioPreguntasTema()
        }
        document.getElementById("idFormTema").reset()
    }
}

function enLista(temaNuevo){
    let lista = document.getElementById("listaTemas")
    let noDataItem= document.getElementById("noData")
    if (noDataItem){
        lista.removeChild(noDataItem)
    }
    let nuevoLi = document.createElement("li")
    let textoTemaNuevo = document.createTextNode(temaNuevo)
    nuevoLi.appendChild(textoTemaNuevo)
    lista.appendChild(nuevoLi)
}

function contador(){
    let contenidoContador= document.getElementById("contador")
    contenidoContador.innerHTML=miSistema.cantidadDeTemas()
}
function enLista2(temaNuevo){
    let lista= document.getElementById("listaSinPreguntas")
    let noDataItem= document.getElementById("noData2")
    if (noDataItem){
        lista.removeChild(noDataItem)
    }
    let nuevoLi= document.createElement("li")
    let textoTemaNuevo= document.createTextNode(temaNuevo)
    nuevoLi.appendChild(textoTemaNuevo)
    lista.appendChild(nuevoLi)
}

function agregarEnSelect(tema){
    let temaNombre=tema.nombreTema()
    let selector= document.getElementById("tema")
    let nuevaOption= document.createElement("option")
    let textoTemaNuevo= document.createTextNode(temaNombre)
    nuevaOption.appendChild(textoTemaNuevo)
    selector.appendChild(nuevaOption)
}

//Área de Alta de preguntas.
function altaDePreguntas (){
    let form= document.getElementById("formPregunta")
    if (form.reportValidity()){ 
        let tema= document.getElementById("tema").value
        let nivel= document.getElementById("nivel").value
        let texto= document.getElementById("pregunta").value
        let respuestaCorrecta= document.getElementById("respuesta").value
        let respuestasIncorrectas= document.getElementById("incorrecta").value
        let pregunta= new Preguntas (tema, nivel, texto, respuestaCorrecta, respuestasIncorrectas)
        if (miSistema.yaExistePregunta(texto)) {
            alert ("Pregunta repetida.")
        }
        else if (pregunta.repiteRespuesta()){
            alert ("La respuesta correcta no puede ser tambien incorrecta")
        }
        else{
            miSistema.agregarPregunta(pregunta)
            contadorPreguntas()
            enLista3()
            promedioPreguntasTema()
            agregarEnTabla(pregunta)
            agregarEnSelect2(pregunta)
            
        }
        document.getElementById("formPregunta").reset()
    }
}

function contadorPreguntas(){
    let contenidoContador= document.getElementById("contador2")
    contenidoContador.innerHTML=miSistema.cantidadDePreguntas()
    
}

function enLista3(){
    let lista= document.getElementById("listaSinPreguntas")
    lista.innerHTML=""
    for (let i = 0; i < miSistema.temas.length; i++) {
        let temasNombre= miSistema.temas[i].nombre
        let tienePregunta= false
        for (let j = 0; j < miSistema.preguntas.length; j++) {
            let preguntaTema= miSistema.preguntas[j].tema
            if(temasNombre === preguntaTema) {    
                tienePregunta=true
                break
            }
        } 
        if (!tienePregunta) {
            nuevoLi = document.createElement("li")
            let texto = miSistema.temaEspecifico(i)
            let textoTemaNuevo = document.createTextNode(texto)
            nuevoLi.appendChild(textoTemaNuevo)
            lista.appendChild(nuevoLi)
        }
    }    
    if (lista.innerHTML == ""){
        let noData= "Sin datos"
        let textoNoData= document.createTextNode(noData)
        let nuevoLi2= document.createElement("li")
        nuevoLi2.appendChild(textoNoData)
        lista.appendChild(nuevoLi2)
        nuevoLi2.id="noData2"
    }
}

function promedioPreguntasTema(){
    let promedioId=document.getElementById("Promedio2")
    promedioId.innerHTML= miSistema.promedioPreguntasPorTema()

}

//Tabla.
function agregarEnTabla(){
    let tabla = document.getElementById("tabla")
    let filasOriginales = tabla.rows.length
    for (let i = filasOriginales - 1; i > 0; i--) {
        tabla.deleteRow(i)
    }
    let ordenamiento = ""
    if (document.getElementById("OrdenCreciente").checked) {
        ordenamiento = "ascendente"
    } 
    else if (document.getElementById("OrdenDecreciente").checked) {
        ordenamiento = "descendente"
    } 
    if (ordenamiento === "ascendente") {
        miSistema.ordenAscendente();
    } else if (ordenamiento === "descendente") {
        miSistema.ordenDescendente();
    }
    for (let i = 0; i < miSistema.preguntas.length; i++) {
        let fila = tabla.insertRow()
        fila.insertCell().innerHTML= miSistema.preguntas[i].tema
        fila.insertCell().innerHTML= miSistema.preguntas[i].nivel
        fila.insertCell().innerHTML= miSistema.preguntas[i].texto
        fila.insertCell().innerHTML= miSistema.preguntas[i].respuestaCorrecta
        fila.insertCell().innerHTML= miSistema.preguntas[i].respuestasIncorrectas
        let temaNombre= miSistema.obtenerTemaPorNombre(miSistema.preguntas[i].tema)
        fila.style.backgroundColor = temaNombre.color        
    }

}

function agregarEnSelect2(pregunta){
    let temaNombre=pregunta.temaPregunta()
    let selector= document.getElementById("TemaElegir")
    let opciones = selector.options
    let existe = false
    for (let i = 0; i < opciones.length; i++) {
        if (opciones[i].text === temaNombre) {
            existe = true
            break
        }
    }
    if (!existe) {
        let nuevaOption= document.createElement("option")
        let textoTemaNuevo= document.createTextNode(temaNombre)
        nuevaOption.appendChild(textoTemaNuevo)
        selector.appendChild(nuevaOption)
    }    
}

//Área de Jugar.
function jugar(){
    let form= document.getElementById("formularioTemasJugar")
    if (form.reportValidity()){
        let tema = document.getElementById("TemaElegir").value
        let nivel = document.getElementById("nivelJuego").value
        textoDeLaPregunta(tema, nivel)
    }
    
}

function textoDeLaPregunta(tema, nivel){
    let preguntaMostrar= miSistema.obtenerPreguntaRandomPorNivelYTema(tema, nivel)
    let mostrarTexto = document.getElementById("textoPregunta")
    let nuevoH3= document.createElement("h3")
    let jugar2= document.getElementById("jugar2")
    jugar2.style.display= "block"
    if (preguntaMostrar){
        let temaNombre= miSistema.obtenerTemaPorNombre(preguntaMostrar.tema)
        nuevoH3.innerHTML = preguntaMostrar.texto
        nuevoH3.style.backgroundColor = temaNombre.color
        nuevoH3.style.padding= "10px"
        nuevoH3.style.border= "2px #fff solid"
        nuevoH3.id = "idNuevoH3"
        mostrarTexto.appendChild(nuevoH3)
        crearButtons(preguntaMostrar)
        // Remueve cualquier evento previo para que no se acumulen.
        let sigPregunta = document.getElementById("siguientePregunta")
        let nuevoSig = sigPregunta.cloneNode(true);
        sigPregunta.parentNode.replaceChild(nuevoSig, sigPregunta);
        nuevoSig.addEventListener("click", function () {
            siguientePregunta();
        });
    }
    else {
        nuevoH3.style.backgroundColor= "#e17c24"
        nuevoH3.style.padding= "10px"
        nuevoH3.style.border= "2px #fff solid"
        nuevoH3.innerHTML = "NO HAY PREGUNTAS DISPONIBLES PARA ESTE NIVEL Y TEMA."
        nuevoH3.id = "idNuevoH3"
        mostrarTexto.appendChild(nuevoH3)
    }
    
}

function crearButtons(preguntaMostrar){
    let button= document.getElementById("botonesForm")
    let respuestaCorrecta= preguntaMostrar.respuestaCorrecta
    let totalRespuestas= miSistema.totalRespuestas(preguntaMostrar)
    totalRespuestas= miSistema.desordenarArray(totalRespuestas)
    for (let i = 0; i < totalRespuestas.length; i++) {
        let nuevoButton= document.createElement("button")
        let textoButton= document.createTextNode(totalRespuestas[i])
        let temaNombre= miSistema.obtenerTemaPorNombre(preguntaMostrar.tema)
        nuevoButton.style.backgroundColor = temaNombre.color 
        nuevoButton.appendChild(textoButton)
        button.appendChild(nuevoButton) 
        if (totalRespuestas[i] === respuestaCorrecta){
            nuevoButton.id = "idDeCorrecto"
        }
        else{
            nuevoButton.id= "idDeIncorrecto"
        }
        nuevoButton.addEventListener("click", function() {
            event.preventDefault();
            if (this.id === "idDeCorrecto") {
                buttonCorrecto(nuevoButton)
            } else {
                buttonIncorrecto(nuevoButton)
            }
        })
    }
    

}

function buttonCorrecto(button){
    if(!button.disabled){
        button.style.backgroundColor = "green"
        let puntajeElemento= document.getElementById("puntajeTotal")
        let puntaje = parseInt(puntajeElemento.innerHTML)
        let nuevoPuntaje= puntaje + 10
        puntajeElemento.innerHTML= nuevoPuntaje
        button.disabled= true
        let botonesIncorrectos = document.querySelectorAll("#idDeIncorrecto")
        botonesIncorrectos.forEach(function(boton) {
            boton.disabled = true
        })
        let audioCorrecto = document.getElementById("audioCorrecto");
        audioCorrecto.play()
        
    }
}

function buttonIncorrecto(button){
    if (!button.disabled) {
        button.style.backgroundColor = "red";
        let puntajeElemento= document.getElementById("puntajeTotal")
        let puntaje = parseInt(puntajeElemento.innerHTML)
        if(puntaje > 0){
            let nuevoPuntaje= puntaje -1
            puntajeElemento.innerHTML= nuevoPuntaje
        }
    }
    let audioIncorrecto= document.getElementById("audioIncorrecto")
    audioIncorrecto.play()

}

function ayuda(){
    let pregunta= document.getElementById("idNuevoH3")
    if (pregunta.innerHTML !== "NO HAY PREGUNTAS DISPONIBLES PARA ESTE NIVEL Y TEMA."){
        let texto= pregunta.innerHTML
        let preguntaTotal= miSistema.obtenerPreguntaPorTexto(texto)
        let ayuda= preguntaTotal.respuestaCorrecta.charAt(0)
        alert ("La respuesta correcta empieza con... " + ayuda)
    }
}

function siguientePregunta(){
    let preguntasDisponibles = []
    let nombre = document.getElementById("TemaElegir").value
    let nivel = document.getElementById("nivelJuego").value
    if (cant === 0) {
        primerPregunta = document.getElementById("idNuevoH3").innerHTML
        cant++
        preguntasHechas.push(primerPregunta)
    }
    for (let i = 0; i < (miSistema.preguntas.length); i++) {
        if (miSistema.preguntas[i].tema === nombre && miSistema.preguntas[i].nivel == nivel && !(preguntasHechas.includes(miSistema.preguntas[i].texto))) {
            preguntasDisponibles.push(miSistema.preguntas[i])
        }
    }
    
    
    if (preguntasDisponibles.length === 1) {
        let botonDeshabilitar= document.getElementById("siguientePregunta")
        botonDeshabilitar.classList.add("deshabilitar")
    }

    if (preguntasDisponibles.length >= 1) {
        let pregunta = preguntasDisponibles[Math.floor(Math.random() * preguntasDisponibles.length)]
        preguntasHechas.push(pregunta.texto)
        document.getElementById("idNuevoH3").innerHTML = pregunta.texto
        let color = miSistema.obtenerTemaPorNombre(nombre).color
        document.getElementById("idNuevoH3").style.backgroundColor = color
        let botonIncorrecto= document.querySelectorAll("#idDeIncorrecto")
        let botonCorrecto= document.getElementById("idDeCorrecto")
        if(botonIncorrecto){
            botonIncorrecto.forEach(function(boton) {
                boton.remove()
            })
        }
        if (botonCorrecto){
            botonCorrecto.remove()
        }
        crearButtons(pregunta)
        // Remueve cualquier evento previo para que no se acumulen.
        let sigPregunta = document.getElementById("siguientePregunta")
        let nuevoSig = sigPregunta.cloneNode(true)
        sigPregunta.parentNode.replaceChild(nuevoSig, sigPregunta)
        nuevoSig.addEventListener("click", function () {
            siguientePregunta()
        })
            
    } 
    
    
}


function limpiar(){
    let botonIncorrecto= document.querySelectorAll("#idDeIncorrecto")
    let botonCorrecto= document.getElementById("idDeCorrecto")
    let h3= document.getElementById("idNuevoH3")
    if(botonIncorrecto){
        botonIncorrecto.forEach(function(boton) {
            boton.remove()
        })
    }
    if (botonCorrecto){
        botonCorrecto.remove()
    }
    h3.remove()
    let puntaje= document.getElementById("puntajeTotal")
    let puntajeMaximo= document.getElementById("puntajeMaximo")
    let puntajeAnterior= parseInt(puntajeMaximo.innerHTML)
    let puntajeActual= parseFloat(puntaje.innerHTML)
    alert("Haz obtenido " + puntajeActual+ " en esta partida." )
    if (isNaN(puntajeAnterior)){
        puntajeMaximo.innerHTML= puntajeActual
    }
    else if(puntajeActual > puntajeAnterior){
        puntajeMaximo.innerHTML= puntajeActual
    }
    puntaje.innerHTML= "0"
    let botonHabilitar= document.getElementById("siguientePregunta")
    botonHabilitar.classList.remove("deshabilitar")
    preguntasHechas= []
    cant=0
    primerPregunta=""
}