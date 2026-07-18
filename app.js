(function () {
  const config = window.FUNNEL_CONFIG || {};

  document.querySelectorAll("[data-price]").forEach((element) => {
    element.textContent = config.price || "399 Mt";
  });

  document.querySelectorAll("[data-offer]").forEach((element) => {
    element.setAttribute("href", config.offerUrl || "oferta.html");
  });

  document.querySelectorAll("[data-lead-download]").forEach((element) => {
    element.setAttribute(
      "href",
      config.leadMagnetUrl || "downloads/Kit_Essencial_Manicure_Iniciante.pdf"
    );
  });

  document.querySelectorAll("[data-checkout]").forEach((element) => {
    element.addEventListener("click", (event) => {
      if (!config.checkoutUrl) {
        event.preventDefault();
        window.alert(
          "Checkout ainda não ligado. Cole o link de pagamento do PaySuite em site/config.js."
        );
        return;
      }
      element.setAttribute("href", config.checkoutUrl);
    });
  });

  document.querySelectorAll("[data-whatsapp]").forEach((element) => {
    if (!config.whatsappNumber) {
      element.hidden = true;
      return;
    }
    const number = String(config.whatsappNumber).replace(/\D/g, "");
    element.setAttribute(
      "href",
      `https://wa.me/${number}?text=${encodeURIComponent(
        "Olá! Tenho uma dúvida sobre o e-book Unhas de Sucesso."
      )}`
    );
  });

  const form = document.querySelector("[data-lead-form]");
  if (form) {
    if (config.leadFormAction) {
      form.setAttribute("action", config.leadFormAction);
      form.setAttribute("method", "post");
    } else {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = form.querySelector("[name='FIRSTNAME']")?.value || "";
        const destination = new URL("obrigado.html", window.location.href);
        if (name) destination.searchParams.set("nome", name);
        window.location.href = destination.toString();
      });
    }
  }

  const greeting = document.querySelector("[data-greeting]");
  if (greeting) {
    const params = new URLSearchParams(window.location.search);
    const name = params.get("nome");
    if (name) greeting.textContent = `Tudo certo, ${name}!`;
  }
})();

