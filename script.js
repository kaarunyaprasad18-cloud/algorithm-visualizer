
let arr = [];

function generateArray() {

    arr = [];

    for (let i = 0; i < 10; i++) {
        arr.push(Math.floor(Math.random() * 100) + 10);
    }

    displayArray();
}

function displayArray() {

    let container = document.getElementById("bars");

    container.innerHTML = "";

    for (let i = 0; i < arr.length; i++) {

        let bar = document.createElement("div");

        bar.className = "bar";
        bar.style.height = arr[i] * 2 + "px";

        container.appendChild(bar);
    }
}

generateArray();
