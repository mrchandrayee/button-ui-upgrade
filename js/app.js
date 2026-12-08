(() => {
  const basic = document.querySelector(".basic-button");
  const premium = document.querySelector(".premium-button");

  function addPressFeedback(button) {
    button.addEventListener("click", () => {
      button.classList.add("is-pressed");
      window.setTimeout(() => button.classList.remove("is-pressed"), 180);
    });
  }

  addPressFeedback(basic);
  addPressFeedback(premium);
})();