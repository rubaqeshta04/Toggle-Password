const inputEle = document.getElementById("inputEle");
const btnEle = document.getElementById("btn");
btnEle.addEventListener("click", () => {
  if (inputEle.type === "password") {
    inputEle.type = "text";
    btnEle.innerText = "Hide";
  } else {
    inputEle.type = "password";
    btnEle.innerText = "Show";
  }
});
