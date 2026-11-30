// Lista de platos de ejemplo. Los precios son ficticios y se pueden modificar.
const platos = [
  { nombre: "Pizza clásica", categoria: "Pizzas", precio: 12000, descripcion: "Pizza con salsa, queso y aceitunas.", emoji: "🍕" },
  { nombre: "Pizza especial", categoria: "Pizzas", precio: 14500, descripcion: "Con queso, jamón y morrones.", emoji: "🍕" },
  { nombre: "Pastas caseras", categoria: "Pastas", precio: 10000, descripcion: "Pasta con salsa a elección.", emoji: "🍝" },
  { nombre: "Hamburguesa completa", categoria: "Hamburguesas", precio: 11000, descripcion: "Carne, queso, tomate y lechuga.", emoji: "🍔" },
  { nombre: "Gaseosa", categoria: "Bebidas", precio: 2000, descripcion: "Bebida fría de 500 ml.", emoji: "🥤" },
  { nombre: "Agua mineral", categoria: "Bebidas", precio: 1500, descripcion: "Agua con o sin gas.", emoji: "💧" },
  { nombre: "Flan casero", categoria: "Postres", precio: 3000, descripcion: "Flan con dulce de leche.", emoji: "🍮" },
  { nombre: "Helado", categoria: "Postres", precio: 3500, descripcion: "Dos bochas a elección.", emoji: "🍨" }
];

const contenedor = document.getElementById("productos");
const campoBusqueda = document.getElementById("busqueda");
const botonesCategoria = document.querySelectorAll(".categoria");
const sinResultados = document.getElementById("sinResultados");
const contador = document.getElementById("contador");

let categoriaActual = "Todos";

function formatoPrecio(precio) {
  return "$" + precio.toLocaleString("es-AR");
}

function mostrarPlatos() {
  const texto = campoBusqueda.value.trim().toLowerCase();

  const encontrados = platos.filter(plato => {
    const coincideCategoria = categoriaActual === "Todos" || plato.categoria === categoriaActual;
    const coincideTexto = plato.nombre.toLowerCase().includes(texto) ||
      plato.categoria.toLowerCase().includes(texto) ||
      plato.descripcion.toLowerCase().includes(texto);
    return coincideCategoria && coincideTexto;
  });

  contenedor.innerHTML = encontrados.map(plato => `
    <article class="tarjeta">
      <div class="tarjeta-imagen" aria-hidden="true">${plato.emoji}</div>
      <div class="tarjeta-contenido">
        <h3>${plato.nombre}</h3>
        <p>${plato.descripcion}</p>
        <div class="tarjeta-pie">
          <span class="precio">${formatoPrecio(plato.precio)}</span>
          <span class="etiqueta">${plato.categoria}</span>
        </div>
      </div>
    </article>
  `).join("");

  sinResultados.hidden = encontrados.length !== 0;
  contador.textContent = encontrados.length === 1
    ? "Se encontró 1 opción"
    : `Se encontraron ${encontrados.length} opciones`;
}

// Funcionalidad 1: buscar por nombre, categoría o descripción.
campoBusqueda.addEventListener("input", mostrarPlatos);

// Funcionalidad 2: filtrar el menú por categoría.
botonesCategoria.forEach(boton => {
  boton.addEventListener("click", () => {
    categoriaActual = boton.dataset.categoria;
    botonesCategoria.forEach(item => item.classList.remove("activa"));
    boton.classList.add("activa");
    mostrarPlatos();
  });
});

// Menú desplegable para celulares.
const menuToggle = document.getElementById("menuToggle");
const navegacion = document.getElementById("navegacion");

menuToggle.addEventListener("click", () => {
  const abierto = navegacion.classList.toggle("abierta");
  menuToggle.setAttribute("aria-expanded", abierto);
});

navegacion.querySelectorAll("a").forEach(enlace => {
  enlace.addEventListener("click", () => {
    navegacion.classList.remove("abierta");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

mostrarPlatos();
