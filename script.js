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
    "It does not matter how slowly you go as long as you do not stop.",
    "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    "The way to get started is to quit talking and begin doing.",
    "Your time is limited, so don't waste it living someone else's life.",
    "If life were predictable it would cease to be life, and be without flavor.",
    "Spread love everywhere you go. Let no one ever come to you without leaving happier.",
    "When you reach the end of your rope, tie a knot in it and hang on.",
    "Always remember that you are absolutely unique. Just like everyone else.",
    "The best and most beautiful things in the world cannot be seen or even touched.",
    "It is during our darkest moments that we must focus to see the light.",
    "Believe you can and you're halfway there. You have brains in your head.",
    "Do not go where the path may lead, go instead where there is no path and leave a trail.",
    "You miss one hundred percent of the shots you don't take.",
    "Whether you think you can or you think you can't, you're right.",
    "I've learned that people will forget what you said, people will forget what you did.",
    "The only thing we have to fear is fear itself.",
    "Darkness cannot drive out darkness; only light can do that.",
    "Injustice anywhere is a threat to justice everywhere.",
    "Education is the most powerful weapon which you can use to change the world.",
    "We must learn to live together as brothers or perish together as fools.",
    "The time is always right to do what is right.",
    "Change will not come if we wait for some other person or some other time.",
    "No one can make you feel inferior without your consent.",
    "You can never be overdressed or overeducated.",
    "No one can make you feel inferior without your consent.",
    "Life is what happens when you're busy making other plans.",
    "The only way to do great work is to love what you do.",
    "In the middle of difficulty lies opportunity.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "The best and most beautiful things in the world cannot be seen or even touched.",
    "It is during our darkest moments that we must focus to see the light.",
    "Keep your face always toward the sunshine and shadows will fall behind you.",
    "Once you choose hope, anything's possible. Hope is the only thing stronger than fear.",
    "We become what we think about most of the time, and that's the strangest secret.",
    "Happiness is not something ready made. It comes from your own actions.",
    "The mind is everything. What you think you become.",
    "Happiness depends upon ourselves. We create our own happiness.",
    "We are what we repeatedly do. Excellence is not an act, but a habit.",
    "The only true wisdom is in knowing you know nothing.",
    "An unexamined life is not worth living. The unexamined life is not human.",
    "I cannot teach anybody anything, I can only make them think.",
    "The secret of getting ahead is getting started. The secret of getting started is breaking your complex.",
    "Success is walking from failure to failure with no loss of enthusiasm.",
    "Don't watch the clock; do what it does. Keep going. The clock never stops.",
    "Success usually comes to those who are too busy to be looking for it.",
    "Whatever you are, be a good one. Whatever you do, do it well.",
    "The harder I work, the luckier I get. Luck is what happens when preparation meets opportunity.",
    "I find that the harder I work, the more luck I seem to have.",
    "Success is not the key to happiness. Happiness is the key to success.",
    "If you love what you are doing, you will be successful. If you love your work.",
    "The only limit to our realization of tomorrow will be our doubts of today.",
    "The only thing standing between you and your goal is the story you keep telling yourself.",
    "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.",
    "What you get by achieving your goals is not as important as what you become.",
    "The only person you are destined to become is the person you decide to be.",
    "Everything you've ever wanted is on the other side of fear.",
    "Your limitation—it's only your imagination. Push yourself, because no one else is going to do it for you.",
    "Great things in business are never done by one person; they're done by a team of people.",
    "It does not matter how slowly you go as long as you do not stop.",
    "Life isn't about getting and having, it's about giving and being.",
    "The most important thing is to enjoy your life—to be happy—it's all that matters.",
    "Four score and seven years ago our fathers brought forth on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.",
    "Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure.",
    "We are met on a great battle-field of that war. We have come to dedicate a portion of that field, as a final resting place for those who here gave their lives.",
    "But, in a larger sense, we can not dedicate—we can not consecrate—we can not hallow—this ground. The brave men, living and dead.",
    "The world will little note, nor long remember what we say here, but it can never forget what they did here. It is for us the living, rather, to be dedicated here.",
    "That we here highly resolve that these dead shall not have died in vain—that this nation, under God, shall have a new birth of freedom.",
    "I have a dream that one day this nation will rise up and live out the true meaning of its creed: We hold these truths to be self-evident.",
    "I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin but by content of their character.",
    "I have a dream today! I have a dream that one day every valley shall be exalted, every hill and mountain shall be made low.",
    "We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights.",
    "That among these are Life, Liberty and the pursuit of Happiness. That to secure these rights, Governments are instituted among Men, deriving their just powers.",
    "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for common defence, promote general Welfare.",
    "Do ordain and establish this Constitution for the United States of America. All legislative Powers herein granted shall be vested in a Congress of the United States.",
    "We choose to go to the moon in this decade and do the other things, not because they are easy, but because they are hard.",
    "Because that goal will serve to organize and measure the best of our energies and skills, because that challenge is one that we are willing to accept.",
    "One that we are unwilling to postpone, and one which we intend to win. Many years ago the great British explorer George Mallory.",
    "When asked why he wanted to climb Mount Everest, because it is there. Space is there, and we're going to climb it.",
    "We shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and success of liberty.",
    "Ask not what your country can do for you—ask what you can do for your country. My fellow citizens of the world: ask not what America will do for you.",
    "Let us begin anew—remembering on both sides that civility is not a sign of weakness, and sincerity is always subject to proof.",
    "Let us never negotiate out of fear. But let us never fear to negotiate. Let both sides explore what problems unite us instead of belaboring those problems which divide us.",
    "And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.",
    "First they came for the Communists, and I did not speak out—because I was not a Communist. Then they came for the Trade Unionists, and I did not speak out.",
    "Then they came for the Jews, and I did not speak out—because I was not a Jew. Then they came for me—and there was no one left to speak for me."
];

// 按键名称映射
const keyDisplayNames = {
    ' ': 'SPACE',
    'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y', 'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P',
    'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H', 'j': 'J', 'k': 'K', 'l': 'L',
    'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N', 'm': 'M'
};

// 键位与手指的映射
const fingerMapping = {
    // 左手小指
    '1': '左手pinky', '!': '左手pinky', 'q': '左手pinky', 'a': '左手pinky', 'z': '左手pinky',
    // 左手无名指
    '2': '左手ring', '@': '左手ring', 'w': '左手ring', 's': '左手ring', 'x': '左手ring',
    // 左手中指
    '3': '左手middle', '#': '左手middle', 'e': '左手middle', 'd': '左手middle', 'c': '左手middle',
    // 左手食指
    '4': '左手index', '$': '左手index', '5': '左手index', '%': '左手index',
    'r': '左手index', 'f': '左手index', 'v': '左手index', 't': '左手index', 'g': '左手index', 'b': '左手index',
    // 左手大拇指 (特殊键)
    ' ': '左手thumb',
    // 右手食指
    '6': '右手index', '^': '右手index', '7': '右手index', '&': '右手index',
    'y': '右手index', 'h': '右手index', 'n': '右手index', 'u': '右手index', 'j': '右手index', 'm': '右手index',
    // 右手中指
    '8': '右手middle', '*': '右手middle', 'i': '右手middle', 'k': '右手middle', ',': '右手middle',
    // 右手无名指
    '9': '右手ring', '(': '右手ring', 'o': '右手ring', 'l': '右手ring', '.': '右手ring',
    // 右手小指
    '0': '右手pinky', ')': '右手pinky', 'p': '右手pinky', ';': '右手pinky', '/': '右手pinky',
    '-': '右手pinky', '=': '右手pinky', '[': '右手pinky', ']': '右手pinky', '\\': '右手pinky',
    "'": '右手pinky',
    // Shift键 - 通常用小指按下，根据字母选择左右小指
    'Shift': '右手pinky'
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
        // 移除所有手指高亮
        document.querySelectorAll('.finger-svg').forEach(f => f.classList.remove('active'));
        // 移除所有手指标签
        document.querySelectorAll('.finger-label').forEach(l => {
            l.classList.remove('visible', 'highlight', 'highlight-shift');
            l.textContent = '';
        });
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

    // 高亮对应的手指
    highlightFinger(keyToPress, isUpperCase);
}

// 高亮对应的手指
function highlightFinger(key, needShift = false) {
    // 移除所有手指高亮和标签
    document.querySelectorAll('.finger-svg').forEach(f => {
        f.classList.remove('active');
        f.classList.remove('active-shift');
    });
    document.querySelectorAll('.finger-label').forEach(l => {
        l.classList.remove('visible', 'highlight', 'highlight-shift');
        l.textContent = '';
    });

    // 如果需要按Shift，高亮右小指（使用不同的颜色）
    if (needShift) {
        const shiftFingerElement = document.getElementById('right-pinky');
        if (shiftFingerElement) {
            shiftFingerElement.classList.add('active-shift');
            // 在右小指上方显示Shift
            const shiftLabel = document.getElementById('right-pinky-label');
            if (shiftLabel) {
                shiftLabel.textContent = 'Shift';
                shiftLabel.classList.add('visible', 'highlight-shift');
            }
        }
    }

    // 获取应该使用的手指
    const finger = fingerMapping[key];
    if (finger) {
        // finger格式是 '左手pinky' 或 '右手index'
        // 提取手和手指类型
        const hand = finger.substring(0, 2); // '左手' 或 '右手'
        const fingerType = finger.substring(2); // 'pinky', 'index' 等
        const handPrefix = hand === '左手' ? 'left' : 'right';
        const fingerElementId = `${handPrefix}-${fingerType}`;
        const fingerLabelId = `${handPrefix}-${fingerType}-label`;

        const fingerElement = document.getElementById(fingerElementId);
        if (fingerElement) {
            fingerElement.classList.add('active');
            // 在手指上方显示按键名称
            const fingerLabel = document.getElementById(fingerLabelId);
            if (fingerLabel) {
                // 获取按键显示名称
                const keyName = keyDisplayNames[key] || key.toUpperCase();
                fingerLabel.textContent = keyName;
                fingerLabel.classList.add('visible', 'highlight');
            }
        }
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
    requestAnimationFrame(() => {
        scrollToCurrentChar();
    });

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
    if (!currentCharElement) return;

    const textDisplayContainer = document.querySelector('.text-display');
    if (!textDisplayContainer) return;

    const charRect = currentCharElement.getBoundingClientRect();
    const containerRect = textDisplayContainer.getBoundingClientRect();
    const containerHeight = textDisplayContainer.offsetHeight;

    // 计算当前字符相对于容器顶部的位置（包括滚动偏移）
    const charTopInContainer = charRect.top - containerRect.top + textDisplayContainer.scrollTop;
    const charHeight = charRect.height;

    // 计算目标滚动位置：使当前字符所在行始终在视口中间
    // 留出上方和下方各约 40% 的空间显示前一行和后一行
    const scrollTarget = charTopInContainer - (containerHeight * 0.5) + (charHeight / 2);

    // 执行滚动
    textDisplayContainer.scrollTo({
        top: scrollTarget,
        behavior: 'smooth'
    });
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
    requestAnimationFrame(() => {
        scrollToCurrentChar();
    });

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
window.addEventListener('DOMContentLoaded', () => {
    initGame();
    updateInstructions();
});

// 保持焦点在按钮上，避免自动触发打字
restartBtn.focus();
