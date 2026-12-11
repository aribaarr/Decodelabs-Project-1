function sayHello() {
  alert("Hello! This is Aarba's DecodeLabs Project 1. Thanks for visiting!");
}

function toggleMenu() {
  var nav = document.getElementById("navLinks");
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
  }
}
