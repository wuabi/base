const codigo = document.getElementById('codigo');
const nombre = document.getElementById('nombre');
const descripcion = document.getElementById('descripcion');
const valor = document.getElementById('valor');

const btnGuardar = document.getElementById('btnGuardar');
const btnLimpiar = document.getElementById('btnLimpiar');

const tablaDatos = document.getElementById('tablaDatos');

const contador = document.getElementById('contador');

const buscar = document.getElementById('buscar');

let registros = [];

let indiceEditar = null;

btnGuardar.addEventListener('click', function(){

    if(
        codigo.value === '' ||
        nombre.value === '' ||
        descripcion.value === '' ||
        valor.value === ''
    ){
        alert('Por favor complete todos los campos');
        return;
    }

    let nuevoRegistro = {

        codigo: codigo.value,
        nombre: nombre.value,
        descripcion: descripcion.value,
        valor: Number(valor.value)

    };

    if(indiceEditar === null){

        registros.push(nuevoRegistro);

    }else{

        registros[indiceEditar] = nuevoRegistro;

        indiceEditar = null;

        btnGuardar.textContent = 'Guardar';

    }

    mostrarDatos();

    limpiarFormulario();

});

btnLimpiar.addEventListener('click', limpiarFormulario);

buscar.addEventListener('keyup', function(){

    mostrarDatos();

});

function mostrarDatos(){

    tablaDatos.innerHTML = '';

    let textoBusqueda = buscar.value.toLowerCase();

    registros.forEach(function(item,index){

        if(
            textoBusqueda !== '' &&
            item.nombre.toLowerCase().indexOf(textoBusqueda) === -1
        ){
            return;
        }

        let fila = document.createElement('tr');

        fila.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.codigo}</td>
            <td>${item.nombre}</td>
            <td>${item.descripcion}</td>
            <td>${item.valor}</td>

            <td>

                <button
                    class="btnEditar"
                    data-index="${index}">
                    Editar
                </button>

                <button
                    class="btnEliminar"
                    data-index="${index}">
                    Eliminar
                </button>

            </td>
        `;

        tablaDatos.appendChild(fila);

    });

    contador.textContent = registros.length;

}

tablaDatos.addEventListener('click', function(e){

    if(e.target.classList.contains('btnEditar')){

        let index = e.target.getAttribute('data-index');

        editarRegistro(index);

    }

    if(e.target.classList.contains('btnEliminar')){

        let index = e.target.getAttribute('data-index');

        eliminarRegistro(index);

    }

});

function editarRegistro(index){

    let item = registros[index];

    codigo.value = item.codigo;
    nombre.value = item.nombre;
    descripcion.value = item.descripcion;
    valor.value = item.valor;

    indiceEditar = index;

    btnGuardar.textContent = 'Actualizar';

}

function eliminarRegistro(index){

    let confirmar = confirm(
        '¿Desea eliminar este registro?'
    );

    if(confirmar){

        registros.splice(index,1);

        mostrarDatos();

    }

}

function limpiarFormulario(){

    codigo.value = '';
    nombre.value = '';
    descripcion.value = '';
    valor.value = '';

    indiceEditar = null;

    btnGuardar.textContent = 'Guardar';

}