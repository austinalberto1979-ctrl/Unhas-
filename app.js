(function () {
  const config = window.FUNNEL_CONFIG || {};
  const whatsappNumber = String(config.whatsappNumber || "").replace(/\D/g, "");
  const whatsappUrl = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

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
    const destination = config.checkoutUrl ||
      (whatsappNumber
        ? whatsappUrl(
            config.whatsappPurchaseMessage ||
              "Olá! Quero comprar o e-book Unhas de Sucesso."
          )
        : "");

    if (!destination) {
      element.addEventListener("click", (event) => {
        event.preventDefault();
        window.alert(
          "A compra ainda não está disponível. Entre em contacto para receber ajuda."
        );
      });
      return;
    }

    element.setAttribute("href", destination);
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noopener");
  });

  document.querySelectorAll("[data-whatsapp]").forEach((element) => {
    if (!config.whatsappNumber) {
      element.hidden = true;
      return;
    }
    element.setAttribute(
      "href",
      whatsappUrl(
        config.whatsappContactMessage ||
          "Olá! Tenho uma dúvida sobre o e-book Unhas de Sucesso."
      )
    );
    element.setAttribute("target", "_blank");
    element.setAttribute("rel", "noopener");
  });

  const form = document.querySelector("[data-lead-form]");
  if (form) {
    if (config.leadFormAction) {
      form.setAttribute("action", config.leadFormAction);
      form.setAttribute("method", "post");
      form.addEventListener("submit", () => {
        const phone = form.querySelector("[name='SMS']");
        if (phone) phone.value = phone.value.replace(/\D/g, "");
      });
    } else {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = form.querySelector("[name='NOME'], [name='FIRSTNAME']")?.value || "";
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
