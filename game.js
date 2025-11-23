class WhackAMoleGame {
    constructor() {
        this.score = 0;
        this.timeLeft = 60;
        this.gameActive = false;
        this.gamePaused = false;
        this.timer = null;
        this.moleInterval = null;
        this.currentMole = null;
        
        this.holes = document.querySelectorAll('.hole');
        this.scoreElement = document.getElementById('score');
        this.timerElement = document.getElementById('timer');
        this.startBtn = document.getElementById('startBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.gameOverlay = document.getElementById('gameOverlay');
        this.finalScoreElement = document.getElementById('finalScore');
        this.restartBtn = document.getElementById('restartBtn');
        
        this.init();
    }
    
    init() {
        // 绑定事件
        this.startBtn.addEventListener('click', () => this.startGame());
        this.pauseBtn.addEventListener('click', () => this.togglePause());
        this.restartBtn.addEventListener('click', () => this.restartGame());
        
        // 为每个洞绑定点击事件（支持触摸）
        this.holes.forEach((hole, index) => {
            hole.addEventListener('click', () => this.hitMole(index));
            hole.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.hitMole(index);
            });
        });
    }
    
    startGame() {
        if (this.gameActive && !this.gamePaused) return;
        
        if (this.gamePaused) {
            // 恢复游戏
            this.gamePaused = false;
            this.pauseBtn.textContent = '暂停';
            this.resumeGame();
        } else {
            // 新游戏
            this.score = 0;
            this.timeLeft = 60;
            this.gameActive = true;
            this.gamePaused = false;
            
            this.updateScore();
            this.updateTimer();
            this.hideOverlay();
            
            this.startBtn.disabled = true;
            this.pauseBtn.disabled = false;
            this.pauseBtn.textContent = '暂停';
            
            this.startTimer();
            this.startMoleAppearing();
        }
    }
    
    togglePause() {
        if (!this.gameActive) return;
        
        this.gamePaused = !this.gamePaused;
        
        if (this.gamePaused) {
            this.pauseBtn.textContent = '继续';
            this.pauseGame();
        } else {
            this.pauseBtn.textContent = '暂停';
            this.resumeGame();
        }
    }
    
    pauseGame() {
        clearInterval(this.timer);
        clearInterval(this.moleInterval);
        if (this.currentMole !== null) {
            this.holes[this.currentMole].classList.remove('active');
            this.currentMole = null;
        }
    }
    
    resumeGame() {
        this.startTimer();
        this.startMoleAppearing();
    }
    
    startTimer() {
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimer();
            
            if (this.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);
    }
    
    startMoleAppearing() {
        // 立即出现第一个地鼠
        this.showRandomMole();
        
        // 设置地鼠出现的间隔（根据剩余时间调整难度）
        const getInterval = () => {
            const baseInterval = 1500;
            const difficultyFactor = Math.max(0.5, this.timeLeft / 60);
            return baseInterval * difficultyFactor;
        };
        
        this.moleInterval = setInterval(() => {
            if (!this.gamePaused && this.gameActive) {
                this.showRandomMole();
            }
        }, getInterval());
    }
    
    showRandomMole() {
        // 如果当前有地鼠，先隐藏
        if (this.currentMole !== null) {
            this.holes[this.currentMole].classList.remove('active');
        }
        
        // 随机选择一个洞（确保不是同一个洞）
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * this.holes.length);
        } while (randomIndex === this.currentMole && this.holes.length > 1);
        
        this.currentMole = randomIndex;
        this.holes[this.currentMole].classList.add('active');
        
        // 地鼠自动消失的时间（根据难度调整）
        const disappearTime = Math.max(800, 2000 - (60 - this.timeLeft) * 15);
        
        setTimeout(() => {
            if (this.currentMole === randomIndex && this.gameActive && !this.gamePaused) {
                this.holes[this.currentMole].classList.remove('active');
                this.currentMole = null;
            }
        }, disappearTime);
    }
    
    hitMole(index) {
        if (!this.gameActive || this.gamePaused) return;
        
        const hole = this.holes[index];
        
        // 检查是否击中地鼠
        if (hole.classList.contains('active') && this.currentMole === index) {
            // 击中
            hole.classList.add('hit');
            hole.classList.remove('active');
            this.score += 10;
            this.updateScore();
            this.currentMole = null;
            
            // 播放击中动画
            setTimeout(() => {
                hole.classList.remove('hit');
            }, 300);
            
            // 立即显示下一个地鼠
            setTimeout(() => {
                if (this.gameActive && !this.gamePaused) {
                    this.showRandomMole();
                }
            }, 400);
        } else {
            // 未击中，扣分
            this.score = Math.max(0, this.score - 5);
            this.updateScore();
        }
    }
    
    updateScore() {
        this.scoreElement.textContent = this.score;
    }
    
    updateTimer() {
        this.timerElement.textContent = this.timeLeft;
        
        // 时间少于10秒时改变颜色
        if (this.timeLeft <= 10) {
            this.timerElement.style.color = '#ff4444';
            this.timerElement.style.animation = 'pulse 1s infinite';
        } else {
            this.timerElement.style.color = '';
            this.timerElement.style.animation = '';
        }
    }
    
    endGame() {
        this.gameActive = false;
        this.gamePaused = false;
        
        clearInterval(this.timer);
        clearInterval(this.moleInterval);
        
        if (this.currentMole !== null) {
            this.holes[this.currentMole].classList.remove('active');
            this.currentMole = null;
        }
        
        this.startBtn.disabled = false;
        this.pauseBtn.disabled = true;
        this.pauseBtn.textContent = '暂停';
        
        this.showOverlay();
    }
    
    showOverlay() {
        this.finalScoreElement.textContent = this.score;
        this.gameOverlay.classList.add('show');
    }
    
    hideOverlay() {
        this.gameOverlay.classList.remove('show');
    }
    
    restartGame() {
        this.hideOverlay();
        this.startGame();
    }
}

// 添加脉冲动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

// 检测图片是否加载成功，失败则使用emoji备用
function checkImageLoad() {
    const img = new Image();
    img.onload = function() {
        // 图片加载成功，不需要做任何事
        console.log('兔子图片加载成功');
    };
    img.onerror = function() {
        // 图片加载失败，添加备用样式
        console.log('兔子图片加载失败，使用emoji备用');
        const style = document.createElement('style');
        style.textContent = `
            .mole::before {
                content: '🐰';
                background-image: none;
                font-size: 40px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #333;
            }
        `;
        document.head.appendChild(style);
    };
    img.src = 'rabbit.jpg';
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    checkImageLoad();
    new WhackAMoleGame();
});

// 防止移动端双击缩放
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

