const imageLamp = document.getElementById("operation-lamp");
const buttonLamp = document.getElementById("operation-button");
let isLamp = false

buttonLamp.addEventListener("click", function () {
    console.log("Bottone cliccato!", isLamp);

if (isLamp) {
    imageLamp.src = "./img/yellow_lamp.png";
    buttonLamp.innerText = "Accendi";
} else {
    imageLamp.src = "./img/white_lamp.png";
    buttonLamp.innerText = "Spegni";
}

isLamp = !isLamp;
});
