
    const startBtn = document.getElementById("startBtn");
    const continueBtn = document.getElementById("continueBtn");
    const restartBtn = document.getElementById("restartBtn");

    const landing = document.getElementById("landing");
    const gameScreen = document.getElementById("gameScreen");
    const reasonsScreen = document.getElementById("reasonsScreen");
    const finalScreen = document.getElementById("finalScreen");

    const gameBoard = document.getElementById("gameBoard");
    const reasonsList = document.getElementById("reasonsList");

    const icons = ["💖","💖","💘","💘","💕","💕","💝","💝","🌹","🌹","✨","✨","😍","😍","🥰","🥰"];

    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let matchedPairs = 0;

    startBtn.addEventListener("click", () => {
      landing.classList.add("hidden");
      gameScreen.classList.remove("hidden");
      startGame();
    });

    continueBtn.addEventListener("click", () => {
      reasonsScreen.classList.add("hidden");
      finalScreen.classList.remove("hidden");
    });

    restartBtn.addEventListener("click", () => {
      finalScreen.classList.add("hidden");
      landing.classList.remove("hidden");
    });

    function startGame() {
      gameBoard.innerHTML = "";
      matchedPairs = 0;
      resetTurn();
      shuffleArray(icons);

      icons.forEach(icon => {
        const tile = document.createElement("div");
        tile.classList.add("card-tile");
        tile.dataset.icon = icon;
        tile.textContent = "❓";
        tile.addEventListener("click", () => flipCard(tile));
        gameBoard.appendChild(tile);
      });
    }

    function flipCard(card) {
      if (lockBoard) return;
      if (card === firstCard) return;
      if (card.classList.contains("matched")) return;

      card.textContent = card.dataset.icon;
      card.classList.add("flipped");

      if (!firstCard) {
        firstCard = card;
        return;
      }

      secondCard = card;
      checkMatch();
    }

    function checkMatch() {
      if (firstCard.dataset.icon === secondCard.dataset.icon) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchedPairs++;
        resetTurn();

        if (matchedPairs === icons.length / 2) {
          setTimeout(showReasons, 700);
        }
      } else {
        lockBoard = true;
        setTimeout(() => {
          firstCard.textContent = "❓";
          secondCard.textContent = "❓";
          firstCard.classList.remove("flipped");
          secondCard.classList.remove("flipped");
          resetTurn();
        }, 800);
      }
    }

    function resetTurn() {
      [firstCard, secondCard, lockBoard] = [null, null, false];
    }

    function shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
    }

    function showReasons() {
      gameScreen.classList.add("hidden");
      reasonsScreen.classList.remove("hidden");

      const reasons = [
        "💖 Your Dedication",
        "💖 Your Tenderness",
        "💖 Your Humor",
        "💖 Your Beauty",
        "💖 Your Heart",
        "💖 Our Future"
      ];

      reasonsList.innerHTML = "";

      reasons.forEach((reason, index) => {
        const item = document.createElement("div");
        item.classList.add("reason-item");
        item.style.animationDelay = `${index * 0.1}s`;
        item.textContent = reason;
        reasonsList.appendChild(item);
      });
    }