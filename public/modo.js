// Antes de pintar: si la web va a volar, no se enseña un instante la versión de lectura.
if (!matchMedia("(prefers-reduced-motion: reduce), (max-height: 459px)").matches) document.documentElement.dataset.modo = "vuelo";
