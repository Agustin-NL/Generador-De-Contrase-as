let slider = document.getElementById("myRange");
let output = document.getElementById("value");

output.innerHTML = slider.value;

// Función para actualizar el valor y estilo de la barra
function updateSlider(x) {
    let roundedValue = Math.round(x); // Evita valores decimales
    output.innerHTML = roundedValue;
    let color = `linear-gradient(90deg, rgb(255,215,0) ${roundedValue}%, rgb(255,255,255) ${roundedValue}%)`;
    slider.style.background = color;
    slider.value = roundedValue; // Asegura que el slider mantenga valores enteros
}

// Evento estándar para actualizar el slider al arrastrarlo
slider.addEventListener("input", function() {
    updateSlider(this.value);
});

// Manejo del movimiento táctil en dispositivos móviles
slider.addEventListener("touchmove", function(event) {
    let touch = event.touches[0];
    let x = touch.clientX - slider.getBoundingClientRect().left;
    
    // Asegurar que no pase de los límites
    let percent = Math.max(0, Math.min((x / slider.offsetWidth) * 100, 100));

    updateSlider(percent);
});

// Generador de contraseñas
const passwordLengthElement = document.getElementById("myRange");
const generatedPasswordElement = document.getElementById("generated");
const copyButton = document.querySelector(".fa-copy");

let passwordLength = parseInt(passwordLengthElement.value, 10);

passwordLengthElement.addEventListener("input", function() {
    passwordLength = parseInt(this.value, 10);
    document.getElementById("value").innerHTML = passwordLength;
});

function generatePassword(length) {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-={}[]|\\:;\"'<>,.?/~";

    let password = "";
    let charSet = uppercase + lowercase + numbers + symbols;

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charSet.length);
        password += charSet[randomIndex];
    }

    return password;
}

document.querySelector("button").addEventListener("click", function() {
    const password = generatePassword(passwordLength);
    generatedPasswordElement.value = password;
});

copyButton.addEventListener("click", function() {
    generatedPasswordElement.select();
    document.execCommand("copy");
});
