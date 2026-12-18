// este es el index 

import{
    prompts,
    Db_equipos, 
    DB_partidos, 
    Db_Jugadores
}from"./src/datos.js"  


import{
   
}from"./src/reportes.js" 

import{
   
}from"./src/equipos.js"  

import{
   
}from"./src/partidos.js"

while(true){ 


    console.log(` 
        
        -----------(partidos)-----------  

        -1

        -2 function3

        -3

        -4
        
        -----------( equipos )-----------
        
        -5

        -6 

        -7 

        -8 

        -9
    
        -----------( reportes )----------- 

        -10 añadiir reporte

        -11

        -12 

        -13 

        -14

        -15 

        -16 

        
        -0
     `) 

    let opvarr 
    
    while(true){ 

        opvarr= Number(prompts("ingrese numero de opcion deseado")) 

        if(opvarr<0 || opvarr>16 || !Number.isInteger(opvarr)){ 

            console.log("opcion ingrsada inexistene") 
            continue
        } 

        break

    }  


    if( opvarr= 1){ 

        continue
    } 

    else if(opvarr= 2){ 


        continue
    } 

    else if(opvarr= 3){ 
        
        continue
    }

    else if(opvarr= 4){ 
        
        continue
    }

    else if(opvarr= 5){ 
        
        continue
    }
    
    else if(opvarr= 6){ 
        
        continue
    }

    else if(opvarr= 7){ 
        
        continue
    }

    else if(opvarr= 8){ 
        
        continue
    }
    
    else if(opvarr= 9){ 
        
        continue
    }

    else if(opvarr= 10){ 
        
        continue
    }

    else if(opvarr= 11){ 
        
        continue
    }

    else if(opvarr= 12){ 
        
        continue
    }

    else if(opvarr= 13){ 
        
        continue
    }

    else if(opvarr= 14){ 
        
        continue
    }

    else if(opvarr= 15){ 
        
        continue
    }

    else if(opvarr= 16){ 
        
        continue
    }

    else if(opvarr= 0){ 
        console.log("salio del programa")
        continue
    }
    


}