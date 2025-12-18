document.addEventListener("DOMContentLoaded", () => {
  const btnCotizar = document.getElementById("btn-cotizar");
  const btnCoberturas = document.getElementById("btn-coberturas");
  const contacto = document.getElementById("contacto");
  const seguros = document.getElementById("seguros");
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  btnCotizar.addEventListener("click", () => {
    contacto.scrollIntoView({ behavior: "smooth" });
  });

  btnCoberturas.addEventListener("click", () => {
    seguros.scrollIntoView({ behavior: "smooth" });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "Enviando...";
    setTimeout(() => {
      status.textContent = "Gracias por tu mensaje.";
      form.reset();
    }, 1000);
  });
});
