// Modo oscuro toggle
  const btnModoOscuro = document.getElementById('btn-modo-oscuro');
  btnModoOscuro.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    document.querySelector('.ranking').classList.toggle('dark-mode');
  });


document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        modal.style.display = 'none';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Menú responsive
    const btnMenu = document.getElementById('btn-menu');
    const menu = document.getElementById('menu');

    if (btnMenu && menu) {
        btnMenu.addEventListener('click', () => {
            menu.classList.toggle('d-none');
            menu.classList.toggle('d-flex');
        });
    }

// Buscador personajes
  const inputBuscador = document.getElementById('buscador-personajes');
  const tarjetasPersonajes = document.querySelectorAll('.personaje, .heroe-villano');

  inputBuscador.addEventListener('input', () => {
    const filtro = inputBuscador.value.toLowerCase();
    tarjetasPersonajes.forEach(tarjeta => {
      const nombre = tarjeta.querySelector('h3, h4')?.textContent.toLowerCase();
      tarjeta.style.display = nombre.includes(filtro) ? 'block' : 'none';
    });
  });

    // Validación de formulario de contacto
    const form = document.getElementById('form-contacto');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const consulta = document.getElementById('consulta').value.trim();

            if (!nombre || !correo || !consulta) {
                alert("Por favor completa todos los campos.");
                return;
            }

            const regexCorreo = /\S+@\S+\.\S+/;
            if (!regexCorreo.test(correo)) {
                alert("Correo no válido.");
                return;
            }

            alert("Formulario enviado correctamente.");
            this.reset();
        });
    }
});

// Votos como variables individuales
var votos_ironman = 0;
var votos_capitanamerica = 0;
var votos_spiderman = 0;
var votos_thor = 0;
var votos_hulk = 0;

// Obtener todos los botones
var botones = document.getElementsByClassName('btn-voto');
for (var i = 0; i < botones.length; i++) {
  botones[i].addEventListener('click', function () {
    var personaje = this.getAttribute('data-id');

    // Aumentar voto según personaje
    if (personaje === 'ironman') votos_ironman++;
    else if (personaje === 'capitanamerica') votos_capitanamerica++;
    else if (personaje === 'spiderman') votos_spiderman++;
    else if (personaje === 'thor') votos_thor++;
    else if (personaje === 'hulk') votos_hulk++;

    // Mostrar resultados
    document.getElementById('resultado').textContent =
      'Iron Man: ' + votos_ironman + ', ' +
      'Capitán América: ' + votos_capitanamerica + ', ' +
      'Spider-Man: ' + votos_spiderman + ', ' +
      'Thor: ' + votos_thor + ', ' +
      'Hulk: ' + votos_hulk;
  });
}


document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('modal-zoom');
    const modalImg = document.getElementById('modal-img');
    const imagenes = document.querySelectorAll('#galeria .fotos img');

    imagenes.forEach(img => {
        img.addEventListener('click', () => {
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Evita scroll del fondo
        });
    });

    // Cierra el modal al hacer clic fuera de la imagen
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            modalImg.src = ''; // Limpiar para que no quede “colgada”
            document.body.style.overflow = ''; // Restaurar scroll
        }
    });
});
//Carrito
let total = 0;            // Total acumulado
let contenidoCarrito = ''; // Texto con los productos añadidos

function agregarProducto(nombre, precio) {
  total += precio;
  contenidoCarrito += nombre + ' - $' + precio + '<br>';

  document.getElementById('item-carrito').innerHTML = contenidoCarrito;
  //document.getElementById('total').textContent = total;
  document.getElementById('total').textContent = total.toFixed(2);
   // Mostrar mensaje temporal de éxito
    const mensaje = document.createElement('div');
    mensaje.textContent = `✅ ${nombre} agregado al carrito`;
    mensaje.className = 'mensaje-exito';
    document.body.appendChild(mensaje);

    setTimeout(() => {
      mensaje.remove();
    }, 2000); // Elimina después de 2 segundos

}

function vaciarCarrito() {
  total = 0;
  contenidoCarrito = '';
  document.getElementById('item-carrito').innerHTML = '';
  document.getElementById('total').textContent = '0.00';
}
//fin carrito

