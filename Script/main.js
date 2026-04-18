import { Productos } from './db.js'

const Contenedor = document.querySelector('.contenedor')



function MostrarProductos(Listar) {

    Contenedor.innerHTML = ""

    Listar.forEach((i) => {
        let Div = document.createElement('div')
        Div.classList.add('ContenedorTarjetas')

        Div.innerHTML =
            `
            <img src="${i.Imagen}" alt="Img">
            <h1>${i.Nombre}</h1>
            <h2>Precio: $${i.Precio}</h2>
            <h3>Stock: ${i.Stock}</h3>
            <p>Descipcion: ${i.Descripcion}</p>
            
                <input type="submit" value="Editar" class="btn btn-warning"> 
                <input type="submit" value="Eliminar" class="btn btn-danger"> 
            </div>
    `
        Contenedor.appendChild(Div)
    })
}

MostrarProductos(Productos)


let BuscarNombre=document.getElementById('Nombre')
let Filtro=document.querySelector('#Busqueda')

Filtro.addEventListener('click',(e)=>{
    e.preventDefault()
    // --->Funcion anonima
    /*
        Declaracion variable= Función con Métodos
    */
   const BuscarporFiltro= Productos.filter(i=>i.Nombre.toLowerCase().includes(BuscarNombre.value.trim().toLowerCase()))
    //---trim : quita espacios vacios

   MostrarProductos(BuscarporFiltro)
})

