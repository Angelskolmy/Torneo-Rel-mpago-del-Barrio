import {
    prompts,
    Db_equipos,
    DB_partidos,
    Db_Jugadores
} from "./src/datos.js"


import {
    ordenarTabla,
    formatearFila,
    formatearTabla,
    nombresInvictos
} from "./src/reportes.js"

import {
    crearEquipo,
    crearTabla,
    buscarEquipo,
    actualizarPuntos,
    registrarPartido
} from "./src/equipos.js"

import {

} from "./src/partidos.js"


let tabla = crearTabla(Db_equipos)


let registrados = []


function mostrarTabla() {

    for (const equipo of tabla) {

        console.log(`${equipo.nombre}: PJ ${equipo.pj} G ${equipo.pg} E ${equipo.pe} P ${equipo.pp} GF ${equipo.gf} GC ${equipo.gc} DG ${equipo.dg} PTS ${equipo.pts}`)
    }
}

function mostrarMenu() {

    console.log(` 
        
        -----------(partidos)-----------  

        -1

        -2 function3

        -3

        -4
        
        -----------( equipos )-----------
        
        -5 crear equipo

        -6 crear tabla

        -7 buscar equipo

        -8 actualizar puntos

        -9 registrar partido
    
        -----------( reportes )----------- 

        -10 Ordenar Tabla

        -11 Formatear Fila

        -12 Formatear Tabla

        -13 Nombres Invictos

        -14

        -15 

        -16 

        
        -0 salir

        (escribe m para ver el menu otra vez)
     `)
}

mostrarMenu()

while (true) { 

    console.log(` 
        
        -----------(partidos)-----------  

        -1

        -2 function3

        -3

        -4
        
        -----------( equipos )-----------
        
        -5 crear equipo

        -6 crear tabla

        -7 buscar equipo

        -8 actualizar puntos

        -9 registrar partido
    
        -----------( reportes )----------- 

        -10 Ordenar Tabla

        -11 Formatear Fila

        -12 Formatear Tabla

        -13 Nombres Invictos

        -14

        -15 

        -16 

        
        -0 salir

        (escribe m para ver el menu otra vez)
    `)


    let opvarr

    while (true) {

        let entrada = prompts("\nopcion (m = menu): ").trim().toLowerCase()

        if (entrada === "m") {

            mostrarMenu()
            continue
        }

        opvarr = Number(entrada)

        if (entrada === "" || opvarr < 0 || opvarr > 16 || !Number.isInteger(opvarr)) {

            console.log("opcion ingresada inexistente")
            continue
        }

        break

    }


    if (opvarr === 1) {

        continue
    }

    else if (opvarr === 2) {


        continue
    }

    else if (opvarr === 3) {

        continue
    }

    else if (opvarr === 4) {

        continue
    }

    else if (opvarr === 5) {


        let nombre = prompts("ingrese el nombre del equipo: ").trim()

        if (nombre === "") {

            console.log("el nombre no puede estar vacio")
        }

        else if (buscarEquipo(tabla, nombre) !== null) {

            console.log("ese equipo ya existe")
        }

        else {

            let nuevo = crearEquipo(nombre)

            tabla.push(nuevo)
            Db_equipos.push(nombre)

            console.log("equipo creado:")
            console.log(nuevo) 


            // a crear qeuipo adaptar funcion de añadir jugadores
        }

        continue
    }

    else if (opvarr === 6) {

        tabla = crearTabla(Db_equipos)
        registrados = []

        console.log("tabla creada")
        mostrarTabla()

        continue
    }

    else if (opvarr === 7) {

        let nombre = prompts("ingrese el nombre del equipo a buscar")
        let equipo = buscarEquipo(tabla, nombre)

        if (equipo === null) {

            console.log("el equipo no existe")
        }

        else {

            console.log(equipo)
        }

        continue
    }

    else if (opvarr === 8) {

        let nombre = prompts("ingrese el nombre del equipo")
        let equipo = buscarEquipo(tabla, nombre)

        if (equipo === null) {

            console.log("el equipo no existe")
        }

        else {

            actualizarPuntos(equipo)
            console.log(equipo)
        }

        continue
    }

    else if (opvarr === 9) {

        let id = Number(prompts("ingrese el id del partido (1 al 9)"))
        let partido = DB_partidos.get(id)

        if (partido === undefined) {

            console.log("el partido no existe")
        }

        else if (registrados.includes(id)) {

            console.log("ese partido ya fue registrado")
        }

        else {

            registrarPartido(tabla, partido)
            registrados.push(id)

            console.log("partido registrado")
            mostrarTabla()
        }

        continue
    }

    else if (opvarr === 10) {

        console.log("\n--- TABLA ORDENADA ---");

        let tablaOrdenada = ordenarTabla(tabla);

        for (const equipo of tablaOrdenada) {
            console.log(equipo.nombre, equipo.pts);
        }

        continue;
    }

    else if (opvarr === 11) {

        console.log("\n--- FORMATO DE UNA FILA ---");

        let tablaOrdenada = ordenarTabla(tabla);

        if (tablaOrdenada.length === 0) {
            console.log("No hay equipos registrados.");
        } else {
            let fila = formatearFila(tablaOrdenada[0], 1);
            console.log(fila);
        }

        continue;
    }

    else if (opvarr === 12) {

        console.log("\n--- TABLA FORMATEADA ---");

        let tablaOrdenada = ordenarTabla(tabla);
        let filas = formatearTabla(tablaOrdenada);

        for (const fila of filas) {
            console.log(fila);
        }

        continue;
    }

    else if (opvarr === 13) {

        console.log("\n--- EQUIPOS INVICTOS ---");

        let invictos = nombresInvictos(tabla);

        if (invictos.length === 0) {
            console.log("No hay equipos invictos.");
        } else {
            invictos.forEach(nombre => {
                console.log(nombre);
            });
        }

        continue;
    }

    else if (opvarr === 14) {

        continue
    }

    else if (opvarr === 15) {

        continue
    }

    else if (opvarr === 16) {

        continue
    }

    else if (opvarr === 0) {
        console.log("salio del programa")
        break
    }



}