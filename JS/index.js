var buttons = document.querySelectorAll("#show-hide-button");
var hiddenTexts = document.querySelectorAll("#hidden-text");

buttons.forEach(function (button, index) {
  button.addEventListener("click", function () {
    if (
      hiddenTexts[index].style.display === "none" ||
      hiddenTexts[index].style.display === ""
    ) {
      hiddenTexts[index].style.display = "block";
      button.innerText = "Hide ";
    } else {
      hiddenTexts[index].style.display = "none";
      button.innerText = "Read More";
    }
  });
});

const mobileMenu = document.getElementById("mobile-menu");
const navMenu = document.querySelector(".nav-menu");

mobileMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("is-active");
  console.log("clicked");
  navMenu.classList.toggle("active");
});
