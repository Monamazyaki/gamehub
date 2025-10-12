document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("startGame").addEventListener("click", () => {
    window.location.href = "./snakegame.html";
  });
  
  document.getElementById("instructions").addEventListener("click", () => {
    window.location.href = "./instructions.html";
  });
  
  document.getElementById("xoxoGame").addEventListener("click", () => {
    window.location.href = "../xoxo/xoxo.html";
  });

  document.getElementById("mainMenu").addEventListener("click", () => {
    window.location.href = "../menu/menu.html";
  });

  document.getElementById("exit").addEventListener("click", () => {
    window.location.href = "https://www.google.com/";
  });
});