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


export {
    ordenarTabla,
    formatearFila,
    formatearTabla,
    nombresInvictos
};