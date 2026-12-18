import {
    prompts,
    Db_equipos, 
    DB_partidos, 
    Db_Jugadores, 
    GeneradorManualPartidos,  
    GenererPartidoSatutomatico, 
    listarPartidos
} from "./src/datos.js"


import {
    ordenarTabla,
    formatearFila,
    formatearTabla,
    nombresInvictos, 
    mostrarTabla, 
    totalGolesTabla, 
    goleadorDelTorneo, 
    goleadoresDeEquipo

} from "./src/reportes.js"

import {
    crearEquipo,
    crearTabla,
    buscarEquipo,
    actualizarPuntos,
    registrarPartido,
    crearJugadores, 
    barraDeGoles
} from "./src/equipos.js "

import {
    validarGoles, 
    tipoResultado, 
    describirPartido, 
    validarPartido, 
} from "./src/partidos.js"

// operadores universales
export let tabla = crearTabla(Db_equipos)
let registrados = []




while (true) { 

    console.log(` 
        
        -----------(partidos)-----------  

        -1 generar partidos

        -2 Listar partidos

        -3 crear / reiniciar tabla de equipos

        -4 buscar equipo en la tabla
        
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

        -14 goles totales del partido

        -15 goleador del torneo

        -16 Goleador por equipo 

        -17 actualizar puntos y diferencia de gol de un equipo

        -18 registrar partido en la tabla (extensión)

         -----------(partidos Extension)-----------  

         -17 actualizar puntos y diferencia de gol de un equipo

         -18 registrar partido en la tabla (extensión)

        
        -0 salir
    `)

    let opvarr
    while(true){ 

        opvarr= Number(prompts("ingrese numero de opcion deseado ")) 

        if(opvarr<0 || opvarr>18 || !Number.isInteger(opvarr)){ 

            console.log("opcion ingresada inexistene") 
            continue
        } 

        break

    }  


    if (opvarr === 1) {

        console.log(` 
            
            -1 manual 
            
            -2 automatico
            
        `)

        let opGeneradorRest 
        while(true){ 

            opGeneradorRest= Number(prompts("ingrese opcion de generador ")) 

            if(opGeneradorRest<=0 || opGeneradorRest>2 || !Number.isInteger(opGeneradorRest)){ 
                console.log("numero de opcion invalido") 
                continue
            } 
            break
        } 
        
        if(opGeneradorRest == 1){ 
            GeneradorManualPartidos()
        } 
        else if(opGeneradorRest == 2){ 
            GenererPartidoSatutomatico()
        }

        continue
    }

    else if (opvarr === 2) {
        listarPartidos()
        continue
    }

   else if (opvarr === 3) {
       
        tabla = crearTabla(Db_equipos)
        registrados = []
        console.log("tabla creada con", tabla.length, "equipos")
        console.log(tabla)
        continue

    }

    else if (opvarr === 4) {
        let nombre = prompts("ingrese el nombre del equipo a buscar: ").trim()
        let equipo = buscarEquipo(tabla, nombre)
    
        if (equipo === null) {
            console.log("el equipo no existe")
        } else {
            console.log(equipo)
        }
        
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

            crearJugadores(nombre)
            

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
        totalGolesTabla()
        continue
    }

    else if (opvarr === 15) {
        goleadorDelTorneo()
        continue
    }

    else if (opvarr === 16) {
        goleadoresDeEquipo()
        continue
    } 

    else if (opvarr === 17) {
        let nombre = prompts("ingrese el nombre del equipo para actualizar puntos: ").trim()
        let equipo = buscarEquipo(tabla, nombre)
    
        if (equipo === null) {
            console.log("el equipo no existe")
        } else {
            actualizarPuntos(equipo)
            console.log("puntos actualizados:", equipo)
        }
        continue
    } 

    else if (opvarr === 18) {
        let id = Number(prompts("ingrese el id del partido (1 al 9): "))
        let partido = DB_partidos.get(id)
    
        if (partido === undefined) {
            console.log("el partido no existe")
        } else if (registrados.includes(id)) {
            console.log("ese partido ya fue registrado")
        } else {
            const local = buscarEquipo(tabla, partido.idLocal)
            const visitante = buscarEquipo(tabla, partido.idVisitante)
    
            if (!local || !visitante) {
                console.log("no se encontraron ambos equipos en la tabla")
            } else {
                registrarPartido(tabla, partido)
                registrados.push(id)
                console.log("partido registrado:", { local, visitante })
            }
        }
        continue
    }

    else if (opvarr === 17) {
        let nombre = prompts("ingrese el nombre del equipo para actualizar puntos: ").trim()
        let equipo = buscarEquipo(tabla, nombre)
    
        if (equipo === null) {
            console.log("el equipo no existe")
        } else {
            actualizarPuntos(equipo)
            console.log("puntos actualizados:", equipo)
        }
        continue
    }


    else if (opvarr === 18) {
        let id = Number(prompts("ingrese el id del partido (1 al 9): "))
        let partido = DB_partidos.get(id)
    
        if (partido === undefined) {
            console.log("el partido no existe")
        } else if (registrados.includes(id)) {
            console.log("ese partido ya fue registrado")
        } else {
            const local = buscarEquipo(tabla, partido.idLocal)
            const visitante = buscarEquipo(tabla, partido.idVisitante)
    
            if (!local || !visitante) {
                console.log("no se encontraron ambos equipos en la tabla")
            } else {
                registrarPartido(tabla, partido)
                registrados.push(id)
                console.log("partido registrado:", { local, visitante })
            }
        }
        continue
    }
  

    else if (opvarr === 0) {
        console.log("salio del programa")
        break
    }



} 


