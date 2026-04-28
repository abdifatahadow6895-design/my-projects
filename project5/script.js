const removeButtons = document.querySelectorAll(".remove");

removeButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const card = this.parentElement.parentElement;

    card.remove();
  });
});
