/*Autor: Juan Pablo Benitez
Numero de estudiante: 324592
Autor: Lucas Conde 
Numero de estudiante: 340100*/



class Sistema {
    constructor(){
        this.temas = []
        this.preguntas = []
    }
    yaExiste(nombre){
        let temaRepetido = false
        for (let i = 0; i < this.temas.length; i++) {
            if (this.temas[i].nombre === nombre) {
                temaRepetido = true
            }
        }
        return temaRepetido
    }
    yaExistePregunta(texto){
        let temaRepetido = false;
        for (let i = 0; i < this.preguntas.length; i++) {
            if (this.preguntas[i].texto === texto) {
                temaRepetido = true;
            }
        }
        return temaRepetido
    }
    obtenerTemaPorNombre(name){
        let resp=null
        for (let i = 0; i < this.temas.length; i++) {
            let objTema = this.temas[i]
            if (objTema.nombre === name){
                resp = objTema
            }
        }
        return resp
    } 
    agregarTema(tema){
        this.temas.push(tema)
    }
    agregarPregunta(pregunta){
        this.preguntas.push(pregunta)
    }
    ordenAscendente(){
        this.preguntas.sort(function(a,b){return a.compararConAscendente(b)});
    }
    ordenDescendente(){
        this.preguntas.sort(function(a,b){return a.compararConDescendente(b)});
    }
    cantidadDeTemas(){
        return this.temas.length
    }
    cantidadDePreguntas(){
        return this.preguntas.length
    }
    temaEspecifico(i){
        return this.temas[i].nombre + ": " + this.temas[i].descripcion
    }
    promedioPreguntasPorTema(){
        let promedio = this.cantidadDePreguntas()/this.cantidadDeTemas()
        let numeroTruncado = Math.trunc (promedio * 100) / 100
        return numeroTruncado
    }
    obtenerPreguntaRandomPorNivelYTema(tema, nivel){
        let resp=[]
        for (let i = 0; i < this.preguntas.length; i++) {
            let objPregunta = this.preguntas[i]
            if (objPregunta.tema === tema && objPregunta.nivel == nivel){
                resp.push(objPregunta); 
            }
        }
        if (resp.length === 0) {
            resp=null
        }
        else{
            let max= resp.length
            let num= Math.floor (Math.random() * max);
            resp= resp [num]
        }
        
        
        return resp
    } 
    obtenerArrayConIncorrectas(pregunta){
        let incorrectasArray= pregunta.respuestasIncorrectas.split(",")
        return incorrectasArray
    }
    totalRespuestas(pregunta){
        let correcta= pregunta.respuestaCorrecta
        let incorrectas= this.obtenerArrayConIncorrectas(pregunta)
        incorrectas.push(correcta); 
        return incorrectas
    }
    desordenarArray(array){
        for (let i = array.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
        
    }
    obtenerPreguntaPorTexto(texto){
        let resp=null
        for (let i = 0; i < this.preguntas.length; i++) {
            let objTema = this.preguntas[i]
            if (objTema.texto === texto){
                resp = objTema
            }
        }
        return resp
    } 
    obtenerTodasLasPreguntasPorTemaYNivel(tema, nivel){
        let resp=[]
        for (let i = 0; i < this.preguntas.length; i++) {
            let objPregunta = this.preguntas[i]
            if (objPregunta.tema === tema && objPregunta.nivel === nivel){
                resp.push(objPregunta); 
            }
        }
        return resp
    }
}


class Tema {
    constructor(nombre, descripcion){
        this.nombre = nombre
        this.descripcion = descripcion
        this.color= this.obtenerColor()
    }
    temaNuevo(){
        let NuevoTema= this.nombre + ": " + this.descripcion;
        return NuevoTema
    }
    nombreTema(){
        return this.nombre
    }
    obtenerColor(){
        let hue = Math.floor(Math.random() * (60 - 30 + 1)) + 30;
        let saturacion = Math.floor(Math.random() * (100 - 70 + 1)) + 70;
        let luz = Math.floor(Math.random() * (70 - 40 + 1)) + 40;
        return `hsl(${hue}, ${saturacion}%, ${luz}%)`;
    }

}


class Preguntas {
    constructor(tema, nivel, texto, respuestaCorrecta, respuestasIncorrectas){
        this.texto = texto
        this.respuestaCorrecta = respuestaCorrecta
        this.respuestasIncorrectas = respuestasIncorrectas
        this.nivel = nivel
        this.tema = tema
    }
    compararConAscendente(otro){
        let dif = this.tema.toUpperCase().localeCompare(otro.tema.toUpperCase());
        if(dif == 0){
            dif = this.nivel - otro.nivel;
        }
        return dif;
    }
    compararConDescendente(otro){
        let dif = this.tema.toUpperCase().localeCompare(otro.tema.toUpperCase());
        if(dif == 0){
            dif = otro.nivel - this.nivel
        }
        return dif;
    }
    temaPregunta(){
        return this.tema
    }
    arrayConIncorrectas(){
        let incorrectasArray= this.respuestasIncorrectas.split(",")
        return incorrectasArray
    }
    repiteRespuesta(){
        let incorrectasArray= this.arrayConIncorrectas()
        let repite= false
        for (let i = 0; i < incorrectasArray.length; i++) {
            if (incorrectasArray[i] === this.respuestaCorrecta)
                repite= true           
        }
        return repite
    }

    
}