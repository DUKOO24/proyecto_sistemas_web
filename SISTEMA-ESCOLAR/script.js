// Variables globales
let alumnos = [];

// Cargar alumnos al iniciar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema escolar iniciado...');
    cargarAlumnos();
    
    // Event listeners
    document.getElementById('form-alumno').addEventListener('submit', registrarAlumno);
    document.getElementById('filtro-grupo').addEventListener('change', filtrarAlumnos);
    document.getElementById('btn-actualizar').addEventListener('click', cargarAlumnos);
});

// Función para cargar alumnos desde el servidor
async function cargarAlumnos() {
    try {
        mostrarLoading();
        console.log('Cargando alumnos desde: obtener_alumnos.php');
        
        const response = await fetch('obtener_alumnos.php', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        console.log('Status:', response.status);
        
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status} - ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log('Alumnos cargados:', data);
        
        alumnos = data;
        mostrarAlumnos(alumnos);
        
    } catch (error) {
        console.error('Error al cargar alumnos:', error);
        mostrarMensaje('Error al cargar la lista de alumnos: ' + error.message, 'error');
        
        // Mostrar tabla vacía
        const cuerpoTabla = document.getElementById('cuerpo-tabla');
        const sinAlumnos = document.getElementById('sin-alumnos');
        cuerpoTabla.innerHTML = '';
        sinAlumnos.style.display = 'block';
    }
}

// Función para mostrar alumnos en la tabla
function mostrarAlumnos(listaAlumnos) {
    const cuerpoTabla = document.getElementById('cuerpo-tabla');
    const sinAlumnos = document.getElementById('sin-alumnos');
    
    if (!listaAlumnos || listaAlumnos.length === 0) {
        cuerpoTabla.innerHTML = '';
        sinAlumnos.style.display = 'block';
        return;
    }
    
    sinAlumnos.style.display = 'none';
    
    cuerpoTabla.innerHTML = listaAlumnos.map(alumno => `
        <tr>
            <td>${alumno.id}</td>
            <td>${alumno.nombre}</td>
            <td>
                <span class="grupo-badge grupo-${alumno.grupo}">
                    ${alumno.grupo}
                </span>
            </td>
            <td>${alumno.fecha_registro}</td>
        </tr>
    `).join('');
}

// Función para filtrar alumnos por grupo
function filtrarAlumnos() {
    const grupoSeleccionado = document.getElementById('filtro-grupo').value;
    
    if (grupoSeleccionado === '') {
        mostrarAlumnos(alumnos);
    } else {
        const alumnosFiltrados = alumnos.filter(alumno => alumno.grupo === grupoSeleccionado);
        mostrarAlumnos(alumnosFiltrados);
    }
}

// Función para registrar un nuevo alumno
async function registrarAlumno(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const nombre = formData.get('nombre').trim();
    const grupo = formData.get('grupo');
    
    // Validación básica
    if (!nombre || !grupo) {
        mostrarMensaje('Por favor completa todos los campos', 'error');
        return;
    }
    
    try {
        console.log('Enviando datos a registrar_alumno.php:', { nombre, grupo });
        
        const response = await fetch('registrar_alumno.php', {
            method: 'POST',
            body: formData
        });
        
        console.log('Response status:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Error HTTP ${response.status}: ${errorText}`);
        }
        
        const result = await response.json();
        console.log('Resultado registro:', result);
        
        if (result.success) {
            mostrarMensaje(result.message, 'success');
            event.target.reset();
            cargarAlumnos();
        } else {
            mostrarMensaje(result.message, 'error');
        }
        
    } catch (error) {
        console.error('Error completo al registrar alumno:', error);
        mostrarMensaje('Error al registrar alumno: ' + error.message, 'error');
    }
}

// Función para mostrar mensajes al usuario
function mostrarMensaje(mensaje, tipo) {
    const mensajeDiv = document.getElementById('mensaje');
    mensajeDiv.textContent = mensaje;
    mensajeDiv.className = tipo === 'success' ? 'mensaje-exito' : 'mensaje-error';
    mensajeDiv.style.display = 'block';
    
    setTimeout(() => {
        mensajeDiv.style.display = 'none';
    }, 5000);
}

// Función para mostrar estado de carga
function mostrarLoading() {
    const cuerpoTabla = document.getElementById('cuerpo-tabla');
    const sinAlumnos = document.getElementById('sin-alumnos');
    
    sinAlumnos.style.display = 'none';
    cuerpoTabla.innerHTML = `
        <tr>
            <td colspan="4" class="loading">Cargando alumnos...</td>
        </tr>
    `;
}