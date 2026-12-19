document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || !link.href.startsWith("https://api.societyofmind.co/login?")) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  window.Capacitor.Plugins.Tablet.login().catch(error => alert(error.message));
}, true);
