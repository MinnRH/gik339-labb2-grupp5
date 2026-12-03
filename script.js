const checkbox = document.getElementById("divStyle");

const textFields = document.getElementsByClassName("textfield");

const button = document.getElementsByTagName("button");

const divElement = document.querySelector(".divBox");

let inputColor;

function handleTextFields(e) {
  console.log(e.target.id);
  if (e.target.id == "content") {
    const textFieldValue = document.createElement("p");
    textFieldValue.innerHTML = e.target.value;
    divElement.insertAdjacentElement("beforeend", textFieldValue);
  }
  if (e.target.id == "color") {
    inputColor = e.target.value;
    console.log(inputColor);
  }
}

checkbox.addEventListener("change", (e) => {
  if (checkbox.checked) {
    divElement.style.backgroundColor = inputColor;
    console.log("test");
  }
});

for (let field of textFields) {
  field.addEventListener("change", handleTextFields);
}

button[0].addEventListener("click", (e) => {
  e.preventDefault();
  divElement.remove();
});
