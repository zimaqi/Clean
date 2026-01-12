window.addEventListener("hashchange", () => {
  history.replaceState(null, "", window.location.pathname);
});
