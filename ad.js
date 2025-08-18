
const adviceContainer = document.getElementById("advice");
const btn = document.getElementById("btn");

const url = "https://api.adviceslip.com/advice";


let getadvice = () => {
    adviceContainer.classList.remove("fade");
    fetch(url)
    .then((data) => data.json()) //نحوله الى JSON
    .then((item) => {
        adviceContainer.textContent = item.slip.advice;
        adviceContainer.classList.remove("fade");

    })
}

btn.addEventListener("click", getadvice);
getadvice();