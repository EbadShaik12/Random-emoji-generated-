var wheel = document.getElementById('wheel');
var spinBtn = document.getElementById('spin-btn');
var resultModal = document.getElementById('result-modal');
var resultEmoji = document.getElementById('result-emoji');
var resultText = document.getElementById('result-text');
var closeBtn = document.getElementById('close-btn');
var copyBtn = document.getElementById('copy-btn');
var rainContainer = document.getElementById('rainfall-container');

var varietyList = [
    { text: "🦄", label: "Magical", color: "red" },
    { text: "😎", label: "Cool", color: "blue" },
    { text: "🔥", label: "Fire", color: "green" },
    { text: "🌈", label: "Rainbow", color: "orange" },
    { text: "🚀", label: "Space", color: "purple" },
    { text: "💎", label: "Gem", color: "pink" },
    { text: "🍕", label: "Pizza", color: "cyan" },
    { text: "👻", label: "Ghost", color: "gray" },
    { text: "🎈", label: "Party", color: "red" },
    { text: "🎉", label: "Tada", color: "blue" },
    { text: "❤️", label: "Love", color: "green" },
    { text: "🌟", label: "Star", color: "orange" },
    { text: "🍀", label: "Lucky", color: "purple" },
    { text: "👑", label: "King", color: "pink" },
    { text: "🎲", label: "Game", color: "cyan" }
];

var foodList = [
    { text: "🍔", label: "Burger", color: "#f59e0b" },
    { text: "🍟", label: "Fries", color: "#ef4444" },
    { text: "🍕", label: "Pizza", color: "#3b82f6" },
    { text: "🌭", label: "Hotdog", color: "#f97316" },
    { text: "🍿", label: "Popcorn", color: "#ec4899" },
    { text: "🧂", label: "Salt", color: "#22c55e" },
    { text: "🥓", label: "Bacon", color: "#dc2626" },
    { text: "🥚", label: "Egg", color: "#06b6d4" },
    { text: "🥯", label: "Bagel", color: "#f59e0b" },
    { text: "🥨", label: "Pretzel", color: "#ef4444" },
    { text: "🥐", label: "Croissant", color: "#3b82f6" },
    { text: "🧀", label: "Cheese", color: "#f97316" },
    { text: "🥗", label: "Salad", color: "#ec4899" },
    { text: "🌮", label: "Taco", color: "#22c55e" },
    { text: "🥪", label: "Sandwich", color: "#dc2626" }
];

var animalList = [
    { text: "🐶", label: "Dog", color: "#a855f7" },
    { text: "🐱", label: "Cat", color: "#eab308" },
    { text: "🐭", label: "Mouse", color: "#ef4444" },
    { text: "🐹", label: "Hamster", color: "#dc2626" },
    { text: "🐰", label: "Rabbit", color: "#06b6d4" },
    { text: "🦊", label: "Fox", color: "#f59e0b" },
    { text: "🐻", label: "Bear", color: "#f97316" },
    { text: "🐼", label: "Panda", color: "#84cc16" },
    { text: "🐨", label: "Koala", color: "#a855f7" },
    { text: "🐯", label: "Tiger", color: "#eab308" },
    { text: "🦁", label: "Lion", color: "#ef4444" },
    { text: "🐮", label: "Cow", color: "#dc2626" },
    { text: "🐷", label: "Pig", color: "#06b6d4" },
    { text: "🐸", label: "Frog", color: "#f59e0b" },
    { text: "🐵", label: "Monkey", color: "#f97316" }
];

var sportsList = [
    { text: "⚽", label: "Soccer", color: "#22c55e" },
    { text: "🏀", label: "Basket", color: "#f97316" },
    { text: "🏈", label: "Football", color: "#84cc16" },
    { text: "⚾", label: "Baseball", color: "#eab308" },
    { text: "🥎", label: "Softball", color: "#ef4444" },
    { text: "🎾", label: "Tennis", color: "#a855f7" },
    { text: "🏐", label: "Volley", color: "#3b82f6" },
    { text: "🏉", label: "Rugby", color: "#06b6d4" },
    { text: "🎱", label: "Pool", color: "#dc2626" },
    { text: "🥏", label: "Frisbee", color: "#f59e0b" },
    { text: "🏓", label: "PingPong", color: "#ef4444" },
    { text: "🏸", label: "Badminton", color: "#3b82f6" },
    { text: "🏒", label: "Hockey", color: "#f97316" },
    { text: "🥊", label: "Boxing", color: "#ec4899" },
    { text: "🛹", label: "Skate", color: "#22c55e" }
];

var faceList = [
    { text: "😎", label: "Cool", color: "#f59e0b" },
    { text: "😍", label: "Love", color: "#ef4444" },
    { text: "🤯", label: "MindBlown", color: "#3b82f6" },
    { text: "🥶", label: "Freezing", color: "#06b6d4" },
    { text: "🤬", label: "Angry", color: "#dc2626" },
    { text: "😱", label: "Scared", color: "#a855f7" },
    { text: "🤠", label: "Cowboy", color: "#f97316" },
    { text: "🤑", label: "Rich", color: "#22c55e" },
    { text: "🥳", label: "Party", color: "#ec4899" },
    { text: "😴", label: "Sleepy", color: "#6b7280" },
    { text: "🤔", label: "Think", color: "#eab308" },
    { text: "🤫", label: "Shhh", color: "#1f2937" },
    { text: "🤡", label: "Clown", color: "#ef4444" },
    { text: "🤥", label: "Liar", color: "#f59e0b" },
    { text: "🤓", label: "Nerd", color: "#06b6d4" }
];

var currentList = varietyList;
var currentAngle = 0;
var isSpinning = false;

var audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function loadTheme(name) {
    if (name == 'variety') {
        currentList = varietyList;
    } else if (name == 'food') {
        currentList = foodList;
    } else if (name == 'animals') {
        currentList = animalList;
    } else if (name == 'sports') {
        currentList = sportsList;
    } else if (name == 'faces') {
        currentList = faceList;
    }

    makeWheel();
}

function makeWheel() {
    wheel.innerHTML = '';

    var gradientString = "";
    var segmentSize = 360 / 15;

    for (var i = 0; i < 15; i++) {
        var item = currentList[i];
        var start = i * segmentSize;
        var end = (i + 1) * segmentSize;

        gradientString += item.color + " " + start + "deg " + end + "deg";

        if (i < 14) {
            gradientString += ", ";
        }

        var element = document.createElement('div');
        element.className = 'segment';

        var rotateAngle = start + (segmentSize / 2);
        element.style.transform = "rotate(" + rotateAngle + "deg)";
        element.style.position = "absolute";
        element.style.top = "50%";
        element.style.left = "50%";

        var span = document.createElement('span');
        span.innerText = item.text;
        span.style.position = "absolute";
        span.style.transform = "translate(-50%, -50%) translateY(-155px)";

        element.appendChild(span);
        wheel.appendChild(element);
    }

    wheel.style.background = "conic-gradient(" + gradientString + ")";
}

function playSound() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.frequency.value = 600;
    gain.gain.value = 0.05;

    osc.start();
    setTimeout(function () {
        osc.stop();
    }, 50);
}

function playWinSound() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = 400;

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();

    osc.frequency.linearRampToValueAtTime(800, audioCtx.currentTime + 0.5);

    setTimeout(function () {
        osc.stop();
    }, 500);
}

function makeRain(emoji) {
    rainContainer.innerHTML = '';

    for (var i = 0; i < 30; i++) {
        var drop = document.createElement('div');
        drop.innerText = emoji;
        drop.className = 'rain-emoji';

        drop.style.left = Math.random() * 100 + "vw";
        drop.style.animationDuration = "2s";
        drop.style.fontSize = "2rem";

        rainContainer.appendChild(drop);
    }
}

spinBtn.onclick = function () {
    if (isSpinning == true) {
        return;
    }

    isSpinning = true;
    resultModal.className = "result-modal hidden";
    rainContainer.innerHTML = '';

    var random = Math.floor(Math.random() * 360);
    var target = currentAngle + 1800 + random;
    currentAngle = target;

    wheel.style.transform = "rotate(" + currentAngle + "deg)";

    var soundLoop = setInterval(function () {
        playSound();
    }, 150);

    setTimeout(function () {
        clearInterval(soundLoop);
        isSpinning = false;

        var actualDegrees = currentAngle % 360;
        var distance = 360 - actualDegrees;
        var segmentSize = 360 / 15;
        var index = Math.floor(distance / segmentSize);

        if (index >= 15) {
            index = 0;
        }

        var winnerItem = currentList[index];

        resultEmoji.innerText = winnerItem.text;
        resultText.innerText = winnerItem.label;
        resultModal.className = "result-modal show";

        playWinSound();
        makeRain(winnerItem.text);

    }, 4000);
};

var buttons = document.getElementsByClassName('theme-btn');
for (var i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function () {
        for (var j = 0; j < buttons.length; j++) {
            buttons[j].className = "theme-btn";
        }

        this.className = "theme-btn active";

        var themeName = this.getAttribute('data-theme');
        loadTheme(themeName);
    };
}

closeBtn.onclick = function () {
    resultModal.className = "result-modal hidden";
};

copyBtn.onclick = function () {
    var text = resultEmoji.innerText;
    navigator.clipboard.writeText(text);
    copyBtn.innerText = "Copied!";

    setTimeout(function () {
        copyBtn.innerText = "Copy";
    }, 2000);
};

loadTheme('variety');
