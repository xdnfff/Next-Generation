window.addEventListener("load", () => {
  const banner = document.getElementById("cookieBanner");
  banner.classList.add("show");

  setTimeout(() => {
    banner.classList.remove("show");
  }, 10000); // скрыть через 3 секунды
});
