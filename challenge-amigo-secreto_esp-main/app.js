// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

/* AMIGO SECRETO:

El usuario deberá agregar nombres mediante un campo de texto y un botón "Adicionar". Los nombres ingresados se mostrarán en una lista visible en la página, 
y al finalizar, un botón "Sortear Amigo" seleccionará uno de los nombres de forma aleatoria, mostrando el resultado en pantalla.

Fucionalidades:
- Agregar nombres: Los usuarios escribirán el nombre de un amigo en un campo de texto y lo agregarán a una lista visible al hacer clic en "Adicionar".
- Validar entrada: Si el campo de texto está vacío, el programa mostrará una alerta pidiendo un nombre válido.
- Visualizar la lista: Los nombres ingresados aparecerán en una lista debajo del campo de entrada.
- Sorteo aleatorio: Al hacer clic en el botón "Sortear Amigo", se seleccionará aleatoriamente un nombre de la lista y se mostrará en la página.
*/

let amigos = [];
let sorteados = new Set();

function agregarAmigo() { // permite añadir un amigo a la lista del juego.
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, ingrese un nombre válido.");
        return;
    }

    // No permitir nombres repetidos (ignorando mayúsculas/minúsculas)
    if (amigos.some(amigo => amigo.toLowerCase() === nombre.toLowerCase())) {
        alert("Ese nombre ya fue agregado.");
        input.value = "";
        return;
    }

    amigos.push(nombre);
    mostrarListaAmigos();
    input.value = "";
}

function mostrarListaAmigos() { // permite mostrar la lista de amigos al añadirlos.
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    amigos.forEach(amigo => {
        const li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function sortearAmigo() { // permite sortear un amigo de la lista de amigos ingresados en esta.
    if (amigos.length === 0) {
        alert("No hay amigos para sortear. Por favor, agregue nombres primero.");
        return;
    }

    // Si ya se sortearon todos, avisar, reiniciar sorteados y limpiar la lista de amigos
    if (sorteados.size === amigos.length) {
        alert("¡Ya se sortearon todos los participantes!");
        sorteados.clear();
        amigos = [];
        mostrarListaAmigos();
        document.getElementById('resultado').textContent = "";
        return;
    }

    let indiceAleatorio;
    let amigoSeleccionado;

    // Buscar un amigo que no haya sido sorteado aún
    do {
        indiceAleatorio = Math.floor(Math.random() * amigos.length);
        amigoSeleccionado = amigos[indiceAleatorio];
    } while (sorteados.has(amigoSeleccionado));

    sorteados.add(amigoSeleccionado);
    document.getElementById('resultado').textContent = `El amigo secreto es: ${amigoSeleccionado}`;
}