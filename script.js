var wheel = document.getElementById('wheel');
var spinBtn = document.getElementById('spin-btn');
var resultModal = document.getElementById('result-modal');
var resultEmoji = document.getElementById('result-emoji');
var resultText = document.getElementById('result-text');
var closeBtn = document.getElementById('close-btn');
var copyBtn = document.getElementById('copy-btn');
var rainContainer = document.getElementById('rainfall-container');

var currentList = [];
var currentAngle = 0;
var isSpinning = false;

// Basic Audio
var audio = new AudioContext();

function beep() {
    var osc = audio.createOscillator();
    var gain = audio.createGain();
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.frequency.value = 600;
    gain.gain.value = 0.05;
    osc.start();
    setTimeout(function () {
        osc.stop();
    }, 50);
}

function winSound() {
    var osc = audio.createOscillator();
    var gain = audio.createGain();
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.frequency.value = 400;
    osc.start();
    osc.frequency.linearRampToValueAtTime(800, audio.currentTime + 0.5);
    setTimeout(function () {
        osc.stop();
    }, 500);
}

function loadTheme(name) {
    // Reset list
    currentList = [];

    if (name == 'variety') {
        currentList.push({ text: "🦄", label: "Magical", color: "red" });
        currentList.push({ text: "😎", label: "Cool", color: "blue" });
        currentList.push({ text: "🔥", label: "Fire", color: "green" });
        currentList.push({ text: "🌈", label: "Rainbow", color: "orange" });
        currentList.push({ text: "🚀", label: "Space", color: "purple" });
        currentList.push({ text: "💎", label: "Gem", color: "pink" });
        currentList.push({ text: "🍕", label: "Pizza", color: "cyan" });
        currentList.push({ text: "👻", label: "Ghost", color: "gray" });
        currentList.push({ text: "🎈", label: "Party", color: "red" });
        currentList.push({ text: "🎉", label: "Tada", color: "blue" });
        currentList.push({ text: "❤️", label: "Love", color: "green" });
        currentList.push({ text: "🌟", label: "Star", color: "orange" });
        currentList.push({ text: "🍀", label: "Lucky", color: "purple" });
        currentList.push({ text: "👑", label: "King", color: "pink" });
        currentList.push({ text: "🎲", label: "Game", color: "cyan" });
    }

    if (name == 'food') {
        currentList.push({ text: "🍔", label: "Burger", color: "#f59e0b" });
        currentList.push({ text: "🍟", label: "Fries", color: "#ef4444" });
        currentList.push({ text: "🍕", label: "Pizza", color: "#3b82f6" });
        currentList.push({ text: "🌭", label: "Hotdog", color: "#f97316" });
        currentList.push({ text: "🍿", label: "Popcorn", color: "#ec4899" });
        currentList.push({ text: "🧂", label: "Salt", color: "#22c55e" });
        currentList.push({ text: "🥓", label: "Bacon", color: "#dc2626" });
        currentList.push({ text: "🥚", label: "Egg", color: "#06b6d4" });
        currentList.push({ text: "🥯", label: "Bagel", color: "#f59e0b" });
        currentList.push({ text: "🥨", label: "Pretzel", color: "#ef4444" });
        currentList.push({ text: "🥐", label: "Croissant", color: "#3b82f6" });
        currentList.push({ text: "🧀", label: "Cheese", color: "#f97316" });
        currentList.push({ text: "🥗", label: "Salad", color: "#ec4899" });
        currentList.push({ text: "🌮", label: "Taco", color: "#22c55e" });
        currentList.push({ text: "🥪", label: "Sandwich", color: "#dc2626" });
    }

    if (name == 'animals') {
        currentList.push({ text: "🐶", label: "Dog", color: "#a855f7" });
        currentList.push({ text: "🐱", label: "Cat", color: "#eab308" });
        currentList.push({ text: "🐭", label: "Mouse", color: "#ef4444" });
        currentList.push({ text: "🐹", label: "Hamster", color: "#dc2626" });
        currentList.push({ text: "🐰", label: "Rabbit", color: "#06b6d4" });
        currentList.push({ text: "🦊", label: "Fox", color: "#f59e0b" });
        currentList.push({ text: "🐻", label: "Bear", color: "#f97316" });
        currentList.push({ text: "🐼", label: "Panda", color: "#84cc16" });
        currentList.push({ text: "🐨", label: "Koala", color: "#a855f7" });
        currentList.push({ text: "🐯", label: "Tiger", color: "#eab308" });
        currentList.push({ text: "🦁", label: "Lion", color: "#ef4444" });
        currentList.push({ text: "🐮", label: "Cow", color: "#dc2626" });
        currentList.push({ text: "🐷", label: "Pig", color: "#06b6d4" });
        currentList.push({ text: "🐸", label: "Frog", color: "#f59e0b" });
        currentList.push({ text: "🐵", label: "Monkey", color: "#f97316" });
    }

    if (name == 'sports') {
        currentList.push({ text: "⚽", label: "Soccer", color: "#22c55e" });
        currentList.push({ text: "🏀", label: "Basket", color: "#f97316" });
        currentList.push({ text: "🏈", label: "Football", color: "#84cc16" });
        currentList.push({ text: "⚾", label: "Baseball", color: "#eab308" });
        currentList.push({ text: "🥎", label: "Softball", color: "#ef4444" });
        currentList.push({ text: "🎾", label: "Tennis", color: "#a855f7" });
        currentList.push({ text: "🏐", label: "Volley", color: "#3b82f6" });
        currentList.push({ text: "🏉", label: "Rugby", color: "#06b6d4" });
        currentList.push({ text: "🎱", label: "Pool", color: "#dc2626" });
        currentList.push({ text: "🥏", label: "Frisbee", color: "#f59e0b" });
        currentList.push({ text: "🏓", label: "PingPong", color: "#ef4444" });
        currentList.push({ text: "🏸", label: "Badminton", color: "#3b82f6" });
        currentList.push({ text: "🏒", label: "Hockey", color: "#f97316" });
        currentList.push({ text: "🥊", label: "Boxing", color: "#ec4899" });
        currentList.push({ text: "🛹", label: "Skate", color: "#22c55e" });
    }

    if (name == 'faces') {
        currentList.push({ text: "😎", label: "Cool", color: "#f59e0b" });
        currentList.push({ text: "😍", label: "Love", color: "#ef4444" });
        currentList.push({ text: "🤯", label: "MindBlown", color: "#3b82f6" });
        currentList.push({ text: "🥶", label: "Freezing", color: "#06b6d4" });
        currentList.push({ text: "🤬", label: "Angry", color: "#dc2626" });
        currentList.push({ text: "😱", label: "Scared", color: "#a855f7" });
        currentList.push({ text: "🤠", label: "Cowboy", color: "#f97316" });
        currentList.push({ text: "🤑", label: "Rich", color: "#22c55e" });
        currentList.push({ text: "🥳", label: "Party", color: "#ec4899" });
        currentList.push({ text: "😴", label: "Sleepy", color: "#6b7280" });
        currentList.push({ text: "🤔", label: "Think", color: "#eab308" });
        currentList.push({ text: "🤫", label: "Shhh", color: "#1f2937" });
        currentList.push({ text: "🤡", label: "Clown", color: "#ef4444" });
        currentList.push({ text: "🤥", label: "Liar", color: "#f59e0b" });
        currentList.push({ text: "🤓", label: "Nerd", color: "#06b6d4" });
    }

    // Draw wheel
    wheel.innerHTML = '';
    var colors = "";
    var size = 360 / 15;

    for (var i = 0; i < 15; i++) {
        var item = currentList[i];
        var angle = i * size;

        // Add color to gradient string
        colors = colors + item.color + " " + angle + "deg " + (angle + size) + "deg";
        if (i < 14) {
            colors = colors + ", ";
        }

        // Add emoji to screen
        var div = document.createElement('div');
        div.className = 'segment';
        div.style.transform = "rotate(" + (angle + size / 2) + "deg)";
        div.style.position = "absolute";
        div.style.top = "50%";
        div.style.left = "50%";

        var text = document.createElement('span');
        text.innerText = item.text;
        text.style.position = "absolute";
        text.style.transform = "translate(-50%, -50%) translateY(-155px)";

        div.appendChild(text);
        wheel.appendChild(div);
    }

    wheel.style.background = "conic-gradient(" + colors + ")";
}

spinBtn.onclick = function () {
    if (isSpinning == true) return;

    isSpinning = true;
    spinBtn.disabled = true;
    resultModal.className = "result-modal hidden";
    rainContainer.innerHTML = '';

    // Resume audio if needed
    if (audio.state === 'suspended') {
        audio.resume();
    }

    // Spin Math
    var random = Math.floor(Math.random() * 360);
    var spins = 1800; // 5 spins
    var total = spins + random;
    currentAngle = currentAngle + total;

    wheel.style.transform = "rotate(" + currentAngle + "deg)";

    // Ticking sound
    var timer = setInterval(function () {
        beep();
    }, 150);

    setTimeout(function () {
        clearInterval(timer);
        isSpinning = false;
        spinBtn.disabled = false;

        // Winner Math
        var remainder = currentAngle % 360;
        var backward = 360 - remainder;
        var index = Math.floor(backward / (360 / 15));

        if (index >= 15) index = 0; // safety

        var winner = currentList[index];

        // Show result
        resultEmoji.innerText = winner.text;
        resultText.innerText = winner.label;
        resultModal.className = "result-modal show";

        winSound();

        // Rain
        for (var k = 0; k < 30; k++) {
            var drop = document.createElement('div');
            drop.innerText = winner.text;
            drop.className = 'rain-emoji';
            drop.style.left = Math.random() * 100 + "vw";
            drop.style.animationDuration = "2s";
            drop.style.fontSize = "2rem";
            rainContainer.appendChild(drop);
        }

    }, 4000);
};

// Handle buttons manually
var allButtons = document.getElementsByClassName('theme-btn');

for (var i = 0; i < allButtons.length; i++) {
    allButtons[i].onclick = function () {
        // Reset classes
        for (var j = 0; j < allButtons.length; j++) {
            allButtons[j].className = "theme-btn";
        }
        // Set active
        this.className = "theme-btn active";

        // Load
        var theme = this.getAttribute('data-theme');
        loadTheme(theme);
    };
}

closeBtn.onclick = function () {
    resultModal.className = "result-modal hidden";
};

copyBtn.onclick = function () {
    var txt = resultEmoji.innerText;
    navigator.clipboard.writeText(txt);
    copyBtn.innerText = "Copied!";
    setTimeout(function () {
        copyBtn.innerText = "Copy";
    }, 2000);
};

// Start
loadTheme('variety');
