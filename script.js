// 打字练习文本
const practiceTexts = [
    "The quick brown fox jumps over the lazy dog.",
    "A journey of a thousand miles begins with a single step.",
    "To be or not to be, that is the question.",
    "All that glitters is not gold.",
    "The only way to do great work is to love what you do.",
    "In the middle of difficulty lies opportunity.",
    "Life is what happens when you're busy making other plans.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "It does not matter how slowly you go as long as you do not stop."
];

// 按键名称映射
const keyDisplayNames = {
    ' ': 'SPACE',
    'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y', 'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P',
    'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H', 'j': 'J', 'k': 'K', 'l': 'L',
    'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N', 'm': 'M'
};

// 游戏状态
let currentText = '';
let currentIndex = 0;
let correctCount = 0;
let incorrectCount = 0;
let startTime = null;
let timerInterval = null;

// DOM 元素
const textDisplay = document.getElementById('text-to-type');
const speedDisplay = document.getElementById('speed');
const accuracyDisplay = document.getElementById('accuracy');
const hintKey = document.getElementById('hint-key');
const hintChar = document.getElementById('hint-char');
const restartBtn = document.getElementById('restart-btn');
const changeTextBtn = document.getElementById('change-text-btn');

// 更新提示信息
function updateInstructions() {
    if (currentIndex >= currentText.length) {
        hintChar.textContent = '';
        return;
    }

    const currentChar = currentText[currentIndex];
    let keyToPress = currentChar.toLowerCase();
    const isUpperCase = currentChar !== keyToPress;

    // 显示字符提示
    if (currentChar === ' ') {
        hintChar.textContent = 'SPACE';
    } else if (isUpperCase) {
        hintChar.textContent = 'Shift + ' + currentChar;
    } else {
        hintChar.textContent = currentChar;
    }
}

// 初始化游戏
function initGame() {
    currentText = practiceTexts[Math.floor(Math.random() * practiceTexts.length)];
    currentIndex = 0;
    correctCount = 0;
    incorrectCount = 0;
    startTime = null;
    
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    updateStats();
    renderText();
    updateInstructions();
    
    // 每次输入后滚动到当前字符
    setTimeout(scrollToCurrentChar, 100);
    
    speedDisplay.textContent = '0';
    accuracyDisplay.textContent = '100';
}

// 渲染文本
function renderText() {
    textDisplay.innerHTML = '';
    
    currentText.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.textContent = char;
        span.dataset.index = index;
        
        if (index < currentIndex) {
            span.classList.add('correct');
        } else if (index === currentIndex) {
            span.classList.add('current');
        } else {
            span.classList.add('pending');
        }
        
        textDisplay.appendChild(span);
    });
    
    // 自动滚动使当前字符居中
    scrollToCurrentChar();
}

// 自动滚动到当前字符
function scrollToCurrentChar() {
    const currentCharElement = textDisplay.querySelector('.char.current');
    if (currentCharElement) {
        currentCharElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'center'
        });
    }
}

// 更新统计信息
function updateStats() {
    const total = correctCount + incorrectCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 100;
    accuracyDisplay.textContent = accuracy;
}

// 更新速度
function updateSpeed() {
    if (!startTime) return;

    const elapsed = (Date.now() - startTime) / 1000 / 60; // 分钟
    if (elapsed > 0) {
        const speed = Math.round(correctCount / elapsed);
        speedDisplay.textContent = speed;
    }
}

// 处理按键
function handleKeyPress(event) {
    if (currentIndex >= currentText.length) return;
    
    // 阻止默认行为，避免页面滚动
    if (event.key === ' ' || event.key === 'Tab') {
        event.preventDefault();
    }
    
    // 启动计时器
    if (!startTime) {
        startTime = Date.now();
        timerInterval = setInterval(updateSpeed, 1000);
    }
    
    const currentChar = currentText[currentIndex];
    const pressedKey = event.key;
    
    // 匹配字符
    if (pressedKey === currentChar) {
        correctCount++;
        currentIndex++;
        
        // 播放正确的音效（可选）
        playSound('correct');
    } else {
        incorrectCount++;
        playSound('incorrect');
    }
    
    updateStats();
    renderText();
    updateInstructions();
    
    // 每次输入后滚动到当前字符
    setTimeout(scrollToCurrentChar, 100);
    
    // 检查是否完成
    if (currentIndex >= currentText.length) {
        completeGame();
    }
}

// 播放音效
function playSound(type) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    if (type === 'correct') {
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } else {
        oscillator.frequency.value = 200;
        oscillator.type = 'square';
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.2);
    }
}

// 完成游戏
function completeGame() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    
    const total = correctCount + incorrectCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 100;
    const elapsed = (Date.now() - startTime) / 1000 / 60;
    const speed = elapsed > 0 ? Math.round(correctCount / elapsed) : 0;
    
    setTimeout(() => {
        alert(`恭喜完成！\n速度: ${speed} 字/分钟\n正确率: ${accuracy}%\n正确: ${correctCount}\n错误: ${incorrectCount}`);
    }, 500);
}

// 事件监听器
document.addEventListener('keydown', handleKeyPress);

restartBtn.addEventListener('click', () => {
    initGame();
    restartBtn.focus();
});

changeTextBtn.addEventListener('click', () => {
    initGame();
    changeTextBtn.focus();
});

// 初始化
initGame();

// 初始时更新提示
updateInstructions();

// 保持焦点在按钮上，避免自动触发打字
restartBtn.focus();
