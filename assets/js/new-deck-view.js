const newDeckForm = document.querySelector("#new-deck-form");
const submitBtn = document.querySelector(".new-deck-view__submit-btn");
const textArea = document.querySelector("textarea");

function disableSubmitBtn() {
  submitBtn.disabled = false;
}

export { disableSubmitBtn };
