import{
    prompts,
    Db_equipos, 
    DB_partidos, 
    Db_Jugadores, 
    nombresJugadores, 
    RendJugadores
}from"./datos.js" 

import {
    ordenarTabla,
    formatearFila,
    formatearTabla,
    nombresInvictos, 
    mostrarTabla
} from "./reportes.js"


function crearEquipo(nombre) {
    return {
        nombre: nombre,
        pj: 0,
        pg: 0,
        pe: 0,
        pp: 0,
        gf: 0,
        gc: 0,
        dg: 0,
        pts: 0,
    }
}
function crearTabla(nombres) {
    const tabla = []
    for (const nombre of nombres) {
        tabla.push(crearEquipo(nombre))
    }
    return tabla
}

function buscarEquipo(tabla, nombre) {
    for (let i = 0; i < tabla.length; i++) {
        if (tabla[i].nombre.toLowerCase() === String(nombre).trim().toLowerCase()) {
            return tabla[i]
        }
    }
    return null
}

function actualizarPuntos(equipo) {
    equipo.pts = equipo.pg * 3 + equipo.pe
    equipo.dg = equipo.gf - equipo.gc
}

function registrarPartido(tabla, partido) {
    const local = buscarEquipo(tabla, partido.idLocal)
    const visitante = buscarEquipo(tabla, partido.idVisitante)

    local.pj++
    visitante.pj++

    local.gf += partido.golesLocal
    local.gc += partido.golesVisitante
    visitante.gf += partido.golesVisitante
    visitante.gc += partido.golesLocal

    if (partido.golesLocal > partido.golesVisitante) {
        local.pg++
        visitante.pp++
    } else if (partido.golesVisitante > partido.golesLocal) {
        visitante.pg++
        local.pp++
    } else {
        local.pe++
        visitante.pe++
    }

    actualizarPuntos(local)
    actualizarPuntos(visitante)
} 

export function crearJugadores(NombreQuipo){ 

    for(let rust = 0;  rust<5; rust++){ 

        let indice=  Db_Jugadores.size()+1

        let newPlayer= nombresJugadores[
            Math.floor( Math.random()*nombresJugadores.length
        )]

        let fichaje= Db_equipos[ 
            Math.floor( Math.random() * Db_equipos.length)
        ] 

        let Rendieminto= Math.floor(Math.random()*10) 

        let honores= RendJugadores[ 
            Math.floor(Math.random()* RendJugadores.length)
        ] 

        Db_Jugadores.set(indice,{

            Nombre:newPlayer, 
            Equipo:fichaje,
            Goles:Rendieminto,
            Destacado:honores

        })  

    }

}

export { crearEquipo, crearTabla, buscarEquipo, actualizarPuntos, registrarPartido }