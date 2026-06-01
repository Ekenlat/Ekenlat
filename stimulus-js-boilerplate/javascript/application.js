import { Application, Controller } from '@hotwired/stimulus';
window.Stimulus = Application.start()

const button = document.querySelector(".btn");

button.addEventListener("click", (event) => {
  console.log(event)
  event.currentTarget.classList.remove("btn-primary");
  event.currentTarget.classList.add("btn-danger");
  event.currentTarget.innerText = "Bingo!";
});
