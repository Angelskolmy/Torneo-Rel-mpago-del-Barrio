import PromptSync from "prompt-sync"; 

export const prompts= PromptSync()  

export const RendJugadores=[ 
    "Goleador", 
    "Promedio"
]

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

export  const nombresJugadores = [
  "Joaquín Ortiz", "Cristóbal Rodríguez", "David Saldarriaga", "Carlos Herrera", "Stiven Martínez",
  "Pablo Ospina", "Daniel Ramírez", "Johan Cuesta", "Felipe Ocampo", "Camilo Rentería",
  "Andrés Castro", "Wilmer Martínez", "Jefferson Córdoba", "Juan Salazar", "Nicolás Moreno",
  "Hugo Cuesta", "Emmanuel Posada", "Miguel Sánchez", "Yeferson Cano", "Julián Betancur",
  "Víctor Torres", "Breiner López", "Deivid Martínez", "Éder Henao", "Martín Saldarriaga",
  "Dylan Suárez", "Rodrigo Echeverri", "Adrián Pérez", "Mauricio Cano", "Mauricio Hernández",
  "Jefferson Pérez", "Germán Tobón", "Lucas Bedoya", "Gustavo García", "Miguel Franco",
  "Duván Zapata", "Lucas Ortiz", "Ángel Cuesta", "Nicolás García", "Yeferson Suárez",
  "Lucas Cortés", "Nelson Tobón", "Stiven Echeverri", "Felipe Ramírez", "Héctor Patiño",
  "Felipe Martínez", "Leonardo Bedoya", "Gustavo Mena", "Gabriel Mosquera", "Rodrigo Medina",
  "Diego Vargas", "Martín Martínez", "Yeison Osorio", "Simón Londoño", "Cristóbal Córdoba",
  "Martín Hernández", "Diego Bedoya", "Anderson Duque", "Tomás Valoyes", "Breiner Duque",
  "Duván Medina", "Edwin Mejía", "Jorge Hernández", "Sergio Ortiz", "Ricardo Mejía",
  "Mateo Marulanda", "Faber Cano", "Iván Osorio", "Santiago Jiménez", "Duván Saldarriaga",
  "Víctor Suárez", "Simón Franco", "Éder Rodríguez", "Ramiro Córdoba", "Cristóbal Murillo",
  "Cristóbal Díaz", "Emilio Murillo", "Andrés Betancur", "Felipe Henao", "Harold Cárdenas",
  "Esteban Muñoz", "Nelson Rodríguez", "Julián Restrepo", "Deivid Ortiz", "Orlando Torres",
  "Adrián Ruiz", "David Henao", "Yamid Palacios", "Jorge Cardona", "Gabriel Herrera",
  "Marcos Castro", "Esteban Marulanda", "Rodrigo Marín", "Emilio Sánchez", "Alejandro Jiménez",
  "Julián Muñoz", "Iván Marín", "Luis Builes", "Sebastián Henao", "Germán Herrera",
  "Samuel Escobar", "Rafael Ramírez", "Iván Builes", "Adrián Zapata", "Isaac Salazar",
  "Orlando Posada", "Pablo Ríos", "Jáder Salazar", "Yamid Betancur", "Fabián Murillo",
  "Ricardo Giraldo", "Fernando Tobón", "Isaac Ruiz", "Samuel Duque", "Marcos Quintero",
  "Brayan Cortés", "Alexis Cortés", "Adrián Hernández", "Wilmer Díaz", "Ricardo Patiño",
  "Cristian Muñoz", "Jhon Marín", "Éder Restrepo", "Emilio Cortés", "Alejandro Castro",
  "Jair Giraldo", "Emilio Montoya", "Johan Ríos", "Camilo Córdoba", "Rodrigo Murillo",
  "Alejandro Cárdenas", "Diego Rojas", "Samuel Ortiz", "Faber Uribe", "Emmanuel Patiño",
  "Gabriel Ortiz", "Breiner Rojas", "Sebastián Gil", "Julián Escobar", "Brayan Ospina",
  "Samuel Cardona", "Yeison Parra", "Pablo Ocampo", "Faber Álvarez", "Iván Posada",
  "Duván Rojas", "Andrés Medina", "Ramiro Builes", "Duván Naranjo", "Simón Saldarriaga",
  "Jorge Escobar", "Mario Mosquera", "Harold Cano", "Leider Restrepo", "Jorge Montoya",
  "Éder Castro", "Yeferson Martínez", "Joaquín Builes", "Germán Marín", "Julián Martínez",
  "Mauricio Betancur", "Álvaro Gómez", "Carlos Naranjo", "Alexis Ruiz", "Felipe Lozano",
  "Joaquín Naranjo", "Leider Franco", "Cristian Duque", "Alexis Franco", "Orlando Marín",
  "Pablo Londoño", "Fernando Quintero", "Yeferson Giraldo", "Alexis Moreno", "Duván Castro",
  "Cristóbal Lozano", "Maximiliano García", "Fabián Rentería", "David Ospina", "Rafael Castro",
  "Jorge Herrera", "Emmanuel Cardona", "Tomás Uribe", "Wilmer Torres", "Cristóbal Marulanda",
  "Luis Salazar", "Luis Valoyes", "Mario Murillo", "Lucas Cuesta", "Cristian Medina",
  "Maximiliano Ramírez", "Adrián Mosquera", "Lucas Echeverri", "Harold Mosquera", "Jair Ríos",
  "Fernando Parra", "Mario López", "Esteban Mejía", "Julián Hernández", "Iván Valencia",
  "Nicolás Cano", "Héctor Rojas", "Dylan Quintero", "Anderson Ortiz", "Orlando Franco",
  "Jefferson Tobón", "Joaquín Ramírez", "Álvaro Martínez", "Kevin Rentería", "David Valencia",
  "Sebastián Ramírez", "Iván Hernández", "Leider Salazar", "Felipe Quintero", "Miguel Echeverri",
  "Mateo Muñoz", "Breiner Cuesta", "Nicolás Escobar", "Fabián Vargas", "Luis Quintero",
  "Juan Cano", "Cristian Sánchez", "Cleiner Sánchez", "Germán Henao", "Hugo Bedoya",
  "Pablo Montoya", "Héctor Cortés", "Sebastián Cardona", "Daniel Gil", "Sebastián Naranjo",
  "Breiner Betancur", "Mario Patiño", "Mauricio Bedoya", "Julián Valoyes", "Martín Posada",
  "Cristóbal Naranjo", "Leonardo Ospina", "Ricardo Muñoz", "Cristian Moreno", "Anderson Cortés",
  "Juan Rojas", "Mateo García", "Cleiner Cardona", "Johan Cárdenas", "Andrés Hernández",
  "Edwin Naranjo", "Gustavo Londoño", "Hugo Gómez", "Ramiro Cano", "Luis Valencia",
  "Alexis Restrepo", "Iván Herrera", "Bruno Álvarez", "Mauricio Arango", "Isaac Cano",
  "Santiago Ríos", "Edwin Hernández", "Marcos Duque", "Pablo Giraldo", "Mauricio Naranjo",
  "Santiago Ramírez", "Iván Ramírez", "Emmanuel Murillo", "Faber Gómez", "Cristóbal Mosquera",
  "Rafael Pérez", "Cleiner Mejía", "Alejandro Escobar", "Jorge Mena", "Joaquín Tobón",
  "Jorge Osorio", "Éder Jiménez", "Nicolás Franco", "Cleiner Rentería", "Pablo Moreno",
  "Germán Naranjo", "Deivid Mosquera", "Stiven Mejía", "Alejandro Ruiz", "Jáder Herrera",
  "Julián Palacios", "Alexis Rodríguez", "Cleiner Mosquera", "Cleiner Saldarriaga", "Mauricio Marulanda",
  "Iván Restrepo", "Ramiro López", "Pablo Saldarriaga", "Camilo Escobar", "Felipe Patiño",
  "Óscar García", "Iván Ocampo", "Jhon Mejía", "Ramiro Tobón", "Edwin García",
  "Emilio Osorio", "Nicolás Giraldo", "David Jiménez", "Bruno Cardona", "Rafael Moreno",
];

export function GeneradorManualPartidos(){   

    let CantRegen 

    while(true){ 
        CantRegen= Number(prompts("Numeros de partidos a crear ")) 

        if(CantRegen<=0 || !Number.isInteger(CantRegen)){
            console.log("numero ingresado invalido") 
            continue
        } 

        break
    } 

    for(let Focus=0; Focus< CantRegen; Focus++){  

        let identifierPartido= DB_partidos.size() + 1

        let contador1=0 
        for(let Equip of Db_equipos){ 
            contador1+=1

            console.log(`Op ${contador1} - ${Equip}`)
            
        } 

        let opEquipovisit 

        while(true){ 
            opEquipovisit= Number(prompts("ingrese opcion de equipo visitante")) 

            if(opEquipovisit<=0 || opEquipovisit>4 || !Number.isInteger(opEquipovisit)){ 
                console.log("opcion ingresada no existe") 
                continue
            } 

            break
        } 

        let EquipoSelecVIsit
        if(opEquipovisit == 1){ 
            EquipoSelecVIsit= Db_equipos[0]
        } 
        else if(opEquipovisit == 2){ 
            EquipoSelecVIsit= Db_equipos[1]
        } 
        else if(opEquipovisit == 3){ 
            EquipoSelecVIsit= Db_equipos[2]
        } 
        else if(opEquipovisit == 4){ 
            EquipoSelecVIsit= Db_equipos[3]
        }   

        let EquipoSfilter= Db_equipos.filter( Db_equipos => Db_equipos !== EquipoSelecVIsit)

        let Cordlord=0
        for (let [Res, Equpi] of Object.entries(EquipoSfilter)){ 
            
            Cordlord+=1
            console.log(`Op ${Cordlord} - ${Equpi}`)
         
        }  

        let EquipoLocal 
        while(true){ 
            EquipoLocal= Number(prompts("ingrese opcion de equipo local")) 

            if(EquipoLocal<=0 || EquipoLocal>EquipoSfilter.length || !Number.isInteger(EquipoLocal)){ 
                console.log("opcion ingresada no existe") 
                continue
            } 

            break
        } 

        let EquipoSelectLocal  

        if(EquipoLocal == 1){ 
            EquipoSelectLocal= EquipoSfilter[0]
        } 

        else if(EquipoLocal == 2){ 
            EquipoSelectLocal= EquipoSfilter[1]
        }

        else if(EquipoLocal == 3){ 
            EquipoSelectLocal= EquipoSfilter[2]
        }

        let GolVisit  
        while(true){ 

            GolVisit= Number(prompts("ingrese numero d egoles del visitante ")) 

            if(GolVisit<0 || GolVisit>10 || !Number.isInteger(GolVisit)){ 

                console.log("cantidad invalida de goles maximo de 10 sin negativos") 
                continue
            } 
            break
        } 

        let GolLocal 
        while(true){ 

            GolLocal= Number(prompts("ingrese numero de goles del local ")) 

            if(GolLocal<0 || GolLocal>10 || !Number.isInteger(GolLocal)){ 

                console.log("cantidad invalida de goles maximo de 10 sin negativos") 
                continue
            } 
            break
        }   

        DB_partidos.set(identifierPartido,{ 

            idLocal: EquipoSelectLocal, 
            idVisitante: EquipoSelecVIsit, 
            golesLocal: GolLocal, 
            golesVisitante: GolVisit
        })

    }
}
 

export function GenererPartidoSatutomatico(){ 

    console.log(` 
    
        Cuantos partidos quiere generar

        1- 50 partidos

        2- 100 partidos 

        3- 1000 partidos

        4- 10000 partidos
    `) 

    let opgenerador 

    while(true){ 
        opgenerador= Number(prompts("ingrreese numero de opcion deseado ")) 

        if(opgenerador<=0 || opgenerador>4 || !Number.isInteger(opgenerador)){ 
            console.log("numero de opcion invalido") 
            continue
        } 
        break
    }

    let tradRengen 

    if(opgenerador == 1){ 
        tradRengen= 50
    }
    else if(opgenerador == 2){ 
        tradRengen=100
    } 

    else if(opgenerador == 3){ 
        tradRengen= 1000
    }

    else if(opgenerador == 4){ 
        tradRengen= 10000
    } 

    for(let razal= 0; razal< tradRengen; razal++){  

        let cipher= DB_partidos.size()+1

        let equipoVisitante= Db_equipos[ 
            Math.floor(Math.random()*Db_equipos.length)
        ]  

        let FilterQuip= Db_equipos.filter(askeland => askeland !== equipoVisitante) 

        let EquipoLocal= FilterQuip[
            Math.floor(Math.random()*FilterQuip.length)
        ] 

        let CantGolLocal= Math.floor(Math.random()*10)

        let CantGolVisitante= Math.floor(Math.random()*10) 

        DB_partidos.set(cipher,{ 

            idLocal:EquipoLocal, 
            idVisitante:equipoVisitante, 
            golesLocal:CantGolLocal, 
            golesVisitante:CantGolVisitante
        })
    }

} 

export function listarPartidos(){ 
    
    let conversos= Array.from(DB_partidos,([Vasto, lorde]) => ({ 

        NumeroPartido:Vasto, 
        ...lorde

    })) 

    console.table(conversos)
}

