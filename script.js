let introSound = document.getElementById("introSound");
introSound.play();
setTimeout(function () {
  introSound.pause();
  introSound.currentTime = 300;
}, 11000);
flashlight = 0;
setTimeout(function () {
  document.getElementById("jumpscareModal").style.display = "flex";

  document.getElementById("dinoSounds").play();
}, 15000);

setTimeout(function () {
  document.getElementById("jumpscareModal").style.display = "none";

  document.getElementById("mid").innerHTML =
    '<img src="imagaes1/DinosGroupimg.png" class="grow" onclick="disappear()" id="dinosaur">';
}, 18000);
function toggleFlashlight() {
  document.getElementById("flashlight").classList.toggle("active");

  flashlight++;
  document.body.classList.toggle("flashlight-cursor", flashlight % 2 == 1);
  console.log(flashlight);
}
document.querySelector(".inventory-image").onclick = toggleFlashlight;
document.addEventListener("mousemove", function (event) {
  document
    .getElementById("flashlight")
    .style.setProperty("--x", event.clientX + "px");
  document
    .getElementById("flashlight")
    .style.setProperty("--y", event.clientY + "px");
});
function playSound() {
  document.getElementById("dinoSounds").play();
}
function disappear() {
  if (flashlight % 2 == 1) {
    document.getElementById("dinosaur").style.display = "none";

    if (document.getElementById("dinosaur").style.display == "none") {
      document.getElementById("second").style.display = "block";
    }
  }
}

document
  .getElementById("mid")
  .addEventListener("animationend", function (event) {
    if (event.target.id == "dinosaur") {
      console.log("Dinosaur reached its final scale!");

      document.getElementById("third").style.display = "flex";
    }
  });
function resetGame() {
  location.reload();
}
function continueGame() {
  alert("Continue button clicked!");
}
function OpenDoor() {
  document.getElementById("doors").src = "imagaes1/opendoors.png";
  id = "doors3";
  onclick = "OpenDoor()";
  document
    .getElementById("doors")
    .setAttribute("onclick", "nextEscapeRoomPage()");
}

function nextEscapeRoomPage() {
  window.location.href = "https://xpl8xf.csb.app/";
}
function modalClose() {
  document.getElementById("myModal01").style.display = "none";
}
function closeWelcomeModal() {
  document.getElementById("welcomeModal").style.display = "none";

  startGame();
}
