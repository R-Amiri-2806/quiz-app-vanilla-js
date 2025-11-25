const score = JSON.parse(localStorage.getItem("score"));
const highScores = JSON.parse(localStorage.getItem("highScores")) || [];
const scoreEle = document.querySelector(".score");
const saveBtn = document.querySelector("button");
const usernameInput = document.querySelector("input");
const alertMessage = document.getElementById("alert-message");

scoreEle.innerText = score;

const saveHandler = () => {
    if(!usernameInput.value) {
        showAlert("Enter a valid Username!");
    } else if(usernameInput.value && !score) {
        showAlert("Can't save 0 as a Score!");
    } else {
        const finalScore = { name: usernameInput.value, score};
        highScores.push(finalScore);
        highScores.sort((a, b) => b.score - a.score);
        highScores.splice(10);

        localStorage.setItem("highScores", JSON.stringify(highScores));
        localStorage.removeItem("score");
        window.location.assign("index.html");
    }
};

const showAlert = (message) => {
    alertMessage.innerHTML = "";
    const alert = document.createElement("p");
    alert.innerText = message;
    alert.classList.add("alert");
    alertMessage.appendChild(alert);

    setTimeout(() => {
        alert.style.display = "none";
    }, 2000)
};

saveBtn.addEventListener("click", saveHandler);