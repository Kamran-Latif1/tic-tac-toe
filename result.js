const params = new URLSearchParams(window.location.search);

const result = params.get("result");
const player = params.get("player");

const msg = document.querySelector("#msg");
const subMsg = document.querySelector("#sub-msg");
const icon = document.querySelector("#icon");
const newGame = document.querySelector("#new");

if (result === "winner") {
    icon.innerHTML = "🏆";
    msg.innerHTML = "Congratulations!";
   subMsg.innerHTML = `<span class="winner-symbol ${player}">${player}</span> is the Winner`;
} else {
    icon.innerHTML = "🤝";
    msg.innerHTML = "Game Draw!";
   subMsg.innerHTML = "Great Match! It's a Draw.";
}

newGame.addEventListener("click", () => {
    window.location.href = "index.html";
});