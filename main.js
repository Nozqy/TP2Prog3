document.addEventListener('DOMContentLoaded', () => {
    
    //logica del filtro
    const inputBusqueda = document.getElementById('busqueda'); // Asegúrate que el id sea 'busqueda'
    
    if (inputBusqueda) {
        const filasReparto = document.querySelectorAll('#cuerpoReparto tr');

        inputBusqueda.addEventListener('input', (e) => {
            const termino = e.target.value.toLowerCase();

            filasReparto.forEach(fila => {
                const nombreActor = fila.querySelector('td').textContent.toLowerCase();
                if (nombreActor.includes(termino)) {
                    fila.style.display = '';
                } else {
                    fila.style.display = 'none';
                }
            });
        });
    }

    //lista de destacados
    const secciones = document.querySelectorAll('section');
    secciones.forEach(sec => {
        sec.addEventListener('click', () => {
            sec.classList.toggle('resaltado');
        });
    });
});