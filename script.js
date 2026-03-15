let multiplier = 1.00;
let isFlying = false;
let gameInterval;

function startGame() {
    if (isFlying) return;
    isFlying = true;
    multiplier = 1.00;
    let crashPoint = (Math.random() * (4.00 - 1.10) + 1.10).toFixed(2);
    
    document.getElementById('bet-btn').style.display = 'none';
    document.getElementById('cashout-btn').style.display = 'block';
    
    gameInterval = setInterval(() => {
        multiplier += 0.02;
        document.getElementById('multiplier').innerText = multiplier.toFixed(2) + "x";
        
        let x = (multiplier - 1) * 30;
        let y = (multiplier - 1) * 20;
        document.getElementById('plane').style.transform = translate(${x}px, -${y}px);

        if (multiplier >= parseFloat(crashPoint)) {
            crash();
        }
    }, 100);
}

function cashOut() {
    if (!isFlying) return;
    clearInterval(gameInterval);
    isFlying = false;
    alert("በስኬት አውጥተዋል: " + multiplier.toFixed(2) + "x");
    resetUI();
}

function crash() {
    clearInterval(gameInterval);
    isFlying = false;
    alert("💥 CRASHED at " + multiplier.toFixed(2) + "x");
    resetUI();
}

function resetUI() {
    document.getElementById('bet-btn').style.display = 'block';
    document.getElementById('cashout-btn').style.display = 'none';
    document.getElementById('multiplier').innerText = "1.00x";
    document.getElementById('plane').style.transform = "translate(0,0)";
}