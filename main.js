document.addEventListener('DOMContentLoaded', () => {
    
    const inputBusqueda = document.getElementById('busqueda');
    
    if (inputBusqueda) {
        // selector con ID 'cuerpoReparto'
        const filasReparto = document.querySelectorAll('#cuerpoReparto tr');

        inputBusqueda.addEventListener('input', (e) => {
            const termino = e.target.value.toLowerCase();

            filasReparto.forEach(fila => {
                // Buscar fila y actor(Actor + Personaje)
                const textoFila = fila.textContent.toLowerCase();
                
                if (textoFila.includes(termino)) {
                    fila.style.display = ''; // La muestra
                } else {
                    fila.style.display = 'none'; // La oculta
                }
            });
        });
    }

    const secciones = document.querySelectorAll('section');
    secciones.forEach(sec => {
        sec.addEventListener('click', () => {
            sec.classList.toggle('resaltado');
        });
    });
});