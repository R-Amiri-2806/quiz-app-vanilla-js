const highScores = JSON.parse(localStorage.getItem("highScores")) || [];
const list = document.querySelector("ol");

highScores.forEach((score, index) => {
    const liEle = document.createElement("li");
    liEle.innerHTML = `
        <span>${index + 1}</span>
        <p>${score.name}</p>
        <span>${score.score}</span>
    `
    list.appendChild(liEle)
});