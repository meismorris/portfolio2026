// morrislam.me footer: copy-email button with a "copied!" toast.
// Works with the markup in footer.html. No dependencies.
(() => {
  const SHOW_MS = 1600;

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Fallback for older browsers / non-secure contexts.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("copy failed");
  }

  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    const wrap = button.closest(".site-footer__copy");
    const toast = wrap && wrap.querySelector(".site-footer__toast");
    const label = toast && toast.querySelector("[data-toast-label]");
    if (!toast || !label) return;
    let timer;

    button.addEventListener("click", async () => {
      const email = button.getAttribute("data-copy-email");
      let ok = true;
      try {
        await copyText(email);
      } catch (e) {
        ok = false;
      }
      label.textContent = ok ? "copied!" : "couldn't copy";
      toast.classList.toggle("is-error", !ok);
      toast.classList.add("is-visible");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("is-visible"), SHOW_MS);
    });
  });
})();
