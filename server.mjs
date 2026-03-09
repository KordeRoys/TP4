import express from 'express'; 
import { obtenerSuperheroePorIdController, buscarSuperheroesPorAtributoController, obtenerSuperheroesMayoresDe30Controller} 
    from './controllers/superheroesController.mjs'; 

const app = express(); 
const PORT = 3005; 

 
// Rutas 
app.get('/superheroes/id/:id', obtenerSuperheroePorIdController); 
app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroesPorAtributoController); //(?) Como obtener el atributo y valor por pantalla? Que dato poner en el navegador
app.get('/superheroes/edad/mayorA30', obtenerSuperheroesMayoresDe30Controller); 

// Levantar el servidor en el puerto 3005 
app.listen(PORT, () => { 
    console.log(`Servidor corriendo en el puerto ${PORT}`); 
}); 

//Ahora para obtener la informacion de por ejemplo el id buscamos la direccion del host mas, por ej los datos del superheroe por ID: ej http://localhost:3005/superheroes/id/2