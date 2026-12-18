import{
    prompts,
    Db_equipos, 
    DB_partidos, 
    Db_Jugadores
}from"./datos.js" 

import {
    crearEquipo,
    crearTabla,
    buscarEquipo,
    actualizarPuntos,
    registrarPartido
} from "./equipos.js" 

import{ 
    tabla
}from "../Resultados.js"


function ordenarTabla(tabla) {
    return [...tabla].sort((a, b) => {

        if (a.pts !== b.pts) {
            return b.pts - a.pts;
        }

        if (a.dg !== b.dg) {
            return b.dg - a.dg;
        }

        if (a.gf !== b.gf) {
            return b.gf - a.gf;
        }

        return a.nombre.localeCompare(b.nombre);
    });
}


function formatearFila(equipo, posicion) {
    const fila = `${posicion}. ${equipo.nombre} | PJ ${equipo.pj} | G ${equipo.pg} | E ${equipo.pe} | P ${equipo.pp} | DG ${equipo.dg > 0 ? `+${equipo.dg}` : equipo.dg} | PTS ${equipo.pts}`;

    return fila;
}

function formatearTabla(tablaOrdenada) {
    return tablaOrdenada.map((equipo, indice) => {
        return formatearFila(equipo, indice + 1);
    });
}


function nombresInvictos(tabla) {
    return tabla
        .filter(equipo => equipo.pp === 0)
        .map(equipo => equipo.nombre);
} 

export function mostrarTabla() {

    for (const equipo of tabla) {

        console.log(`${equipo.nombre}: PJ ${equipo.pj} G ${equipo.pg} E ${equipo.pe} P ${equipo.pp} GF ${equipo.gf} GC ${equipo.gc} DG ${equipo.dg} PTS ${equipo.pts}`)
    }
} 

export function GeneradorId(){ 

    const Numeros= "0123456789"; 
    const characters= "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let id= ""; 

    for(let alfanumeric1=0; alfanumeric1<3; alfanumeric1++){ 

        id+= characters[Math.floor(Math.random() * characters.length)]

    } 

    for(let alfanumeric2=0; alfanumeric2<3; alfanumeric2++){ 

        id+= Numeros[Math.floor(Math.random()*Numeros.length)]

    } 

    return id
}

export function totalGolesTabla(){ 

    let ind= GeneradorId()
    let Resultado= new Map()
    let Torneo= Array.from(tabla.values()) 

    let Totalgoles= Torneo.reduce((Sind, full) => { 
        return Sind + full.gf
    },0) 

    Resultado.set(ind,{
        Torneo: "Torneo del barrio", 
        GolesTorneo: Totalgoles,
    }) 

    let conversios= Array.from(Resultado,([set, up]) => ({ 

        IdTorneo:set, 
        ...up

    })) 

    console.table(conversios)


} 

export function goleadorDelTorneo(){  

    let Resultado2= new Map() 
    let indentifir= GeneradorId()


    let connversorTem= Array.from(Db_Jugadores.values())
     
    let TeamCup= tabla.map(prestige=> prestige.nombre) 

    let SelectorPlayer= connversorTem.filter(Aegis =>  
        TeamCup.includes(Aegis.Equipo) && 
        Aegis.Destacado === "Goleador"
    ) 

    Resultado2.set(indentifir, SelectorPlayer.map(jugador  => ({ 

        Jugador:jugador.Nombre, 
        Equipo:jugador.Equipo, 
        Goles:jugador.Goles, 
        Reconocimiento: jugador.Destacado
    })))


    let tranform= Array.from(Resultado2.values()).flat() 

    let VersioOrganiz= tranform.sort( 
        (Darker1, Darker2) =>{ 

            if(Darker1.Goles !== Darker2.Goles ){ 
                return Darker1.Goles - Darker2.Goles
            } 

            return Darker1.Jugador.localeCompare(Darker2.Jugador, "es",{
                sensitivity: "base"
            })

        }
    ) 

    console.table(VersioOrganiz.slice(0,10))
} 

export function goleadoresDeEquipo(){ 

    let señals= GeneradorId()
    let Resultado3= new Map()

    let astharot= Db_equipos.map(encastor => encastor)    
    let ocnve= Array.from(Db_Jugadores.values())

    let shakrazad=  astharot.map( loby =>{ 
        let PlayerBase= ocnve.filter(Ankor => 
        Ankor.Equipo === loby && 
        Ankor.Destacado === "Goleador"    
    ) 

    let oscox= PlayerBase.sort((andurin, ice) => {

        if(andurin.Goles !== ice.Goles){ 
           return ice.Goles - andurin.Goles 
        } 

        return andurin.Nombre.localeCompare(ice.Nombre, "es", {sensitivity: "base"})

    }).slice(0,1)  

    return oscox.map(Rorsach => ({ 
        Jugador:Rorsach.Nombre, 
        Equipo:Rorsach.Equipo, 
        Goles:Rorsach.Goles
    }))

    })

    Resultado3.set(señals, shakrazad.flat()) 

    console.table(Resultado3.get(señals))


}



export {
    ordenarTabla,
    formatearFila,
    formatearTabla,
    nombresInvictos
};