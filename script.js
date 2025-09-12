// Seleccionamos todos los botones que tienen la clase "add-to-cart"
const buttons = document.querySelectorAll('.add-to-cart');
const carrito = document.getElementById("number");

let numero = parseInt(carrito.textContent.trim()); // número inicial del carrito

// Recorremos cada botón encontrado
buttons.forEach(button => {
    // Añadimos un "listener" que espera el evento 'click' en cada botón
    button.addEventListener('click', (event) => {
        event.preventDefault(); // Evitamos que la página recargue

        numero++; // sumamos 1
        carrito.textContent = ` ${numero}`; // actualizamos el navbar

        // Mostramos la alerta de SweetAlert2
        Swal.fire({
            title: '¡tu vapo ya se Añadio al Carrito!',
            text: 'Tu producto se ha agregado correctamente.',
            icon: 'success',
            confirmButtonText: 'Genial'
        });
    });
});
