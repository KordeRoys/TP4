import express from 'express'; 
import { obtenerSuperheroePorIdController, buscarSuperheroesPorAtributoController, obtenerSuperheroesMayoresDe30Controller} 
    from './controllers/superheroesController.mjs'; 

const app = express(); 
const PORT = 3005; 


// Rutas 
app.get('/superheroes/id/:id', obtenerSuperheroePorIdController); 
app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroesPorAtributoController); 
app.get('/superheroes/edad/mayorA30', obtenerSuperheroesMayoresDe30Controller); // * (?) Aprender a leer el codigo, por que mayorA30 solo obtiene los datos de IronMan si tambien Thor sobrepasa los 1000 años

// Levantar el servidor en el puerto 3005 
app.listen(PORT, () => { 
    console.log(`Servidor corriendo en el puerto ${PORT}`); 
}); 

//Ahora para obtener la informacion de por ejemplo el id buscamos la direccion del host mas, por ej los datos del superheroe por ID: ej http://localhost:3005/superheroes/id/2
//Para acceder a http://localhost:3005/superheroes/atributo/edad/25
/* Otra cosa a tener en cuenta: Valores estaticos y dinamicos
los estaticos /atributos no se modifican y los dinamicos /:atributos con valores que cambian en relacion a al tipo de dato que se quiere acceder
*/