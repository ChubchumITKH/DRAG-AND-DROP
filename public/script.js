
const boxs = document.querySelectorAll(".box");
const container = document.querySelector(".big-container");

let StartX = 0;
let StartY = 0;

let currentBox = undefined;

let Index = 1;

boxs.forEach((box) => {

    box.addEventListener("mousedown" , function (e) {

        e.preventDefault();

        currentBox = e.currentTarget;

        currentBox.style.zIndex = Index;
        Index++;

        StartX = e.clientX - currentBox.offsetLeft;
        StartY = e.clientY - currentBox.offsetTop;

        container.addEventListener("mousemove" , mouseMove);
        container.addEventListener("mouseup" , mouseUp);
    })
})

function mouseMove(event) {
    currentBox.style.marginLeft = `${event.clientX - StartX}px`;
    currentBox.style.marginTop = `${event.clientY - StartY}px`;
}

function mouseUp() {
    container.removeEventListener("mousemove" , mouseMove);
}