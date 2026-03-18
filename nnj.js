let userScore = 0;
let compScore = 0;

const rocks = document.querySelectorAll(".rock");
const msg = document.querySelector("#msg"); // Fixed selector

const genComprock = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

// Draw game function
const drawGame = () => {
    console.log("Game was a draw.");
    msg.innerText = "Game was Draw. Play again.";
    msg.style.backgroundColor = "gray";
};

// Show winner function
const showWinner = (userWin) => {
    if (userWin) {
        userScore++; // Update score
        console.log("You win!");
        msg.innerText = "You Win!";
        msg.style.backgroundColor = "green";
    } else {
        compScore++; // Update score
        console.log("You lose.");
        msg.innerText = "You Lose";
        msg.style.backgroundColor = "red";
    }
    console.log(`Score => You: ${userScore}, Computer: ${compScore}`);
};

// Main game function
const playGame = (userrock) => {
    console.log("User choice =", userrock);

    const Comprock = genComprock();
    console.log("Computer choice =", Comprock);

    if (userrock === Comprock) {
        drawGame();
    } else {
        let userWin;
        if (userrock === "rock") {
            userWin = Comprock !== "paper";
        } else if (userrock === "paper") {
            userWin = Comprock !== "scissors";
        } else if (userrock === "scissors") {
            userWin = Comprock !== "rock";
        }
        showWinner(userWin);
    }
};

// Event listeners
rocks.forEach((rock) => {
    rock.addEventListener("click", () => {
        const userrock = rock.getAttribute("id");
        playGame(userrock);
    });
});
