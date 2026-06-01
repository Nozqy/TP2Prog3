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


document.addEventListener('DOMContentLoaded', () => {
  
    const refrigerios = ["Café", "Tostadas", "Yogur", "Fruta", "Té"];
    const lista = document.getElementById('lista-refrigerios');
    refrigerios.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        lista.appendChild(li);
    });
    document.getElementById('btn-contar').addEventListener('click', () => {
        document.getElementById('resultado-contador').innerText = "Total: " + refrigerios.length;
    });

   
    document.querySelectorAll('.tarjeta').forEach(t => {
        t.addEventListener('click', () => {
            t.classList.toggle('seleccionada');
            const cont = document.querySelectorAll('.seleccionada').length;
            document.getElementById('contador').innerText = cont;
        });
    });

    
    const items = [{n:"Item 1", c:"pequeño"}, {n:"Item 2", c:"grande"}, {n:"Item 3", c:"pequeño"}];
    const contenedor = document.getElementById('contenedor-items');
    const render = (arr) => {
        contenedor.innerHTML = "";
        arr.map(i => contenedor.innerHTML += `<p>${i.n}</p>`);
    };
    document.getElementById('btn-todo').addEventListener('click', () => render(items));
    document.getElementById('btn-pequeños').addEventListener('click', () => {
        render(items.filter(i => i.c === "pequeño"));
    });
});