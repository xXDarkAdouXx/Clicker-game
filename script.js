let score = 0;
let pointsPerClick = 1;
let pointsPerIdle = 0;
let autoPointsPerSecond = 0;
let clickUpgradeCost = 10;
let pointPerIdleUpgradeCost = 100;
timeBetweenClick = 5000;

let autoClickCost = 1000;
let autoIdleActive = false;
let autoClickerActive = false;

const clickerButton = document.getElementById("clicker");

const scoreDisplay = document.getElementById("score-value");

const upgradeClickButton = document.getElementById("upgrade-click");
const upgradeIdleButton = document.getElementById("upgrade-idle");
const upgradeAutoClickButton = document.getElementById("upgrade-auto");

function idleTick() {
	if (!autoIdleActive) return;
	score += pointsPerIdle;
	score += autoPointsPerSecond;
	scoreDisplay.textContent = score.toFixed(2);

	setTimeout(idleTick, 1000);
}

function idleClick() {
	if (!autoClickerActive) return;
	score += pointsPerClick;
	scoreDisplay.textContent = score.toFixed(2);
    console.log(score)
	setTimeout(idleClick, timeBetweenClick);
}

clickerButton.addEventListener("click", () => {
	score += pointsPerClick;

	document.getElementById("score-value").textContent = score;
});


upgradeClickButton.addEventListener("click", () => {
	if (score >= clickUpgradeCost) {
		pointsPerClick = pointsPerClick+0.5;
		score -= clickUpgradeCost;
		clickUpgradeCost = clickUpgradeCost * 1.5;
		document.getElementById("click-cost").textContent =
			clickUpgradeCost.toFixed(2);
		document.getElementById("score-value").textContent = score.toFixed(2);
	}
});

upgradeIdleButton.addEventListener("click", () => {
	if (score >= pointPerIdleUpgradeCost) {
		pointsPerIdle++;
		score -= pointPerIdleUpgradeCost;
		pointPerIdleUpgradeCost = pointPerIdleUpgradeCost * 1.5;
		if (!autoIdleActive) {
			autoIdleActive = true;
			idleTick();
		}
	}
	document.getElementById("idle-cost").textContent =
		pointPerIdleUpgradeCost.toFixed(2);
	document.getElementById("score-value").textContent = score.toFixed(2);
});

upgradeAutoClickButton.addEventListener("click", () => {
            console.log(score);

	if (score >= autoClickCost) {
        console.log(score);
        
		score -= autoClickCost;
		autoClickCost *= 1.5;
		timeBetweenClick -= 20;
		if (!autoClickerActive) {
			autoClickerActive = true;
			idleClick();
		}

		document.getElementById("auto-cost").textContent =autoClickCost.toFixed(2);
		document.getElementById("score-value").textContent = score.toFixed(2);
	}
});
