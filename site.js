(function () {
  const cfg = window.BAKEPROFIT || {};
  const price = cfg.price || "$10";
  const product = cfg.product || "Bakery Profit";

  function checkoutHref() {
    const raw = String(cfg.checkoutUrl || "").trim();
    if (!raw) return "";
    try {
      const url = new URL(raw, window.location.href);
      if (!url.searchParams.get("redirect_url")) {
        url.searchParams.set("redirect_url", new URL("thank-you.html", window.location.href).href);
      }
      return url.toString();
    } catch {
      return raw;
    }
  }

  function showCheckoutNotice() {
    const modal = document.getElementById("checkoutModal");
    if (modal) modal.classList.remove("hidden");
  }

  function hideCheckoutNotice() {
    const modal = document.getElementById("checkoutModal");
    if (modal) modal.classList.add("hidden");
  }

  const href = checkoutHref();
  document.querySelectorAll("[data-buy]").forEach((el) => {
    el.textContent = el.dataset.buyLabel || ("Buy " + product + ", " + price);
    if (href) {
      el.setAttribute("href", href);
    } else {
      el.setAttribute("href", "#buy");
      el.addEventListener("click", (event) => {
        event.preventDefault();
        showCheckoutNotice();
      });
    }
  });

  document.querySelectorAll("[data-price]").forEach((el) => {
    el.textContent = price;
  });

  const close = document.getElementById("closeCheckoutModal");
  if (close) close.addEventListener("click", hideCheckoutNotice);
  const modal = document.getElementById("checkoutModal");
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) hideCheckoutNotice();
    });
  }
})();
