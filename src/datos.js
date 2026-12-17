import PromptSync from "prompt-sync"; 

export const prompts= PromptSync() 

export let Db_equipos=[
    "Los Halcones",
    "Rayo Azul",
    "Deportivo Barrio",
    "Furia Roja"
]; 

export let DB_partidos= new Map([ 

     [1, {
        idLocal: "Los Halcones",
        idVisitante: "Rayo Azul",
        golesLocal: 3,
        golesVisitante: 1,
    }],

    [2, {
        idLocal: "Deportivo Barrio",
        idVisitante: "Furia Roja",
        golesLocal: 2,
        golesVisitante: 2,
    }],

    [3, {
        idLocal: "Rayo Azul",
        idVisitante: "Furia Roja",
        golesLocal: 0,
        golesVisitante: 0,
    }],

    [4, {
        idLocal: "Los Halcones",
        idVisitante: "Deportivo Barrio",
        golesLocal: 1,
        golesVisitante: 1,
    }],

    [5, {
        idLocal: "Furia Roja",
        idVisitante: "Los Halcones",
        golesLocal: 2,
        golesVisitante: 1,
    }],

    [6, {
        idLocal: "Deportivo Barrio",
        idVisitante: "Rayo Azul",
        golesLocal: 4,
        golesVisitante: 2,
    }],

    [7, {
        idLocal: "Los Halcones",
        idVisitante: "Rayo Azul",
        golesLocal: 2,
        golesVisitante: 0,
    }],

    [8, {
        idLocal: "Furia Roja",
        idVisitante: "Los Halcones",
        golesLocal: 1,
        golesVisitante: 3,
    }],

    [9, {
        idLocal: "Deportivo Barrio",
        idVisitante: "Los Halcones",
        golesLocal: 2,
        golesVisitante: 1,
    }],

]) 

export let Db_Jugadores= new Map([ 

    // LOS HALCONES
    [1, { Nombre: "Sara Restrepo", Equipo: "Los Halcones", Goles: 4, Destacado: "Goleador" }],

    [2, { Nombre: "Daniel Cárdenas", Equipo: "Los Halcones", Goles: 2, Destacado: "Promedio" }],

    [3, { Nombre: "Andrés Molina", Equipo: "Los Halcones", Goles: 3, Destacado: "Promedio" }],

    [4, { Nombre: "Santiago Vélez", Equipo: "Los Halcones", Goles: 1, Destacado: "Promedio" }],

    [5, { Nombre: "Nicolás Herrera", Equipo: "Los Halcones", Goles: 5, Destacado: "Goleador" }],

    // RAYO AZUL
    [6, { Nombre: "Juan Pablo Arango", Equipo: "Rayo Azul", Goles: 2, Destacado: "Promedio" }],

    [7, { Nombre: "David Castro", Equipo: "Rayo Azul", Goles: 4, Destacado: "Goleador" }],

    [8, { Nombre: "Sebastián Rojas", Equipo: "Rayo Azul", Goles: 1, Destacado: "Promedio" }],

    [9, { Nombre: "Felipe Moreno", Equipo: "Rayo Azul", Goles: 3, Destacado: "Promedio" }],

    [10, { Nombre: "Camilo Torres", Equipo: "Rayo Azul", Goles: 2, Destacado: "Promedio" }],

    // DEPORTIVO BARRIO
    [11, { Nombre: "Mateo Gil", Equipo: "Deportivo Barrio", Goles: 3, Destacado: "Promedio" }],

    [12, { Nombre: "Kevin Mosquera", Equipo: "Deportivo Barrio", Goles: 4, Destacado: "Goleador" }],

    [13, { Nombre: "Esteban Ramírez", Equipo: "Deportivo Barrio", Goles: 2, Destacado: "Promedio" }],

    [14, { Nombre: "Julián Pardo", Equipo: "Deportivo Barrio", Goles: 1, Destacado: "Promedio" }],

    [15, { Nombre: "Cristian López", Equipo: "Deportivo Barrio", Goles: 5, Destacado: "Goleador" }],

    // FURIA ROJA
    [16, { Nombre: "Valentina Ruiz", Equipo: "Furia Roja", Goles: 2, Destacado: "Promedio" }],

    [17, { Nombre: "Mariana Gómez", Equipo: "Furia Roja", Goles: 4, Destacado: "Goleador" }],

    [18, { Nombre: "Laura Sánchez", Equipo: "Furia Roja", Goles: 1, Destacado: "Promedio" }],

    [19, { Nombre: "Isabella Méndez", Equipo: "Furia Roja", Goles: 3, Destacado: "Promedio" }],

    [20, { Nombre: "Paula Fernández", Equipo: "Furia Roja", Goles: 2, Destacado: "Promedio" }],

]);


