// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有功能
    initParticles();
    initDateDisplay();
    initFullscreenBlessing();
    initPhotoGallery();
    initFireworks();
    
    // 添加页面加载动画
    animatePageLoad();
});

// 粒子背景初始化
function initParticles() {
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ['#ff6b6b', '#ffa726', '#4ecdc4', '#45b7d1']
            },
            shape: {
                type: 'circle',
                stroke: {
                    width: 0,
                    color: '#000000'
                }
            },
            opacity: {
                value: 0.5,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: true,
                    speed: 4,
                    size_min: 0.3,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#ffffff',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'repulse'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            }
        },
        retina_detect: true
    });
}



// 日期显示
function initDateDisplay() {
    const currentDate = document.getElementById('currentDate');
    const currentYear = document.getElementById('currentYear');
    
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    
    currentDate.textContent = now.toLocaleDateString('zh-CN', options);
    currentYear.textContent = now.getFullYear();
}

// 满屏祝福生成器
function initFullscreenBlessing() {
    const generateBtn = document.getElementById('generateFullscreen');
    const blessingPreview = document.getElementById('blessingPreview');
    const fullscreenEffect = document.getElementById('fullscreenEffect');
    
    const birthdayMessages = [
        "生日快乐！",
        "🎂 生日快乐 🎂",
        "Happy Birthday!",
        "祝你生日快乐！",
        "🎉 生日快乐 🎉",
        "生日快乐 🎈",
        "🎊 生日快乐 🎊",
        "祝寿星生日快乐！",
        "✨ 生日快乐 ✨",
        "🎁 生日快乐 🎁"
    ];
    
    generateBtn.addEventListener('click', function() {
        const name = '代梓彤';
        
        // 清空之前的效果
        fullscreenEffect.innerHTML = '';
        
        // 显示预览信息
        blessingPreview.innerHTML = `<p>正在为 ${name} 生成满屏生日祝福...</p>`;
        
        // 创建满屏祝福效果
        createFullscreenBlessing(name);
        
        // 触发庆祝动画
        celebrate();
    });
    
    // 初始预览信息
    blessingPreview.innerHTML = '<p>点击上方按钮，为 代梓彤 生成满屏的生日祝福效果！</p>';
}

// 创建满屏祝福效果
function createFullscreenBlessing(name) {
    const fullscreenEffect = document.getElementById('fullscreenEffect');
    const birthdayMessages = [
        "生日快乐！",
        "🎂 生日快乐 🎂", 
        "Happy Birthday!",
        "祝你生日快乐！",
        "🎉 生日快乐 🎉",
        "生日快乐 🎈",
        "🎊 生日快乐 🎊",
        "祝寿星生日快乐！",
        "✨ 生日快乐 ✨",
        "🎁 生日快乐 🎁"
    ];
    
    // 显示全屏效果
    fullscreenEffect.style.display = 'block';
    
    // 添加祝福样式
    const blessingStyle = document.createElement('style');
    blessingStyle.textContent = `
        .fullscreen-effect {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(0, 0, 0, 0.9);
            display: none;
            z-index: 2000;
            overflow: hidden;
        }
        
        .blessing-message {
            position: absolute;
            font-size: 2em;
            font-weight: bold;
            color: white;
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
            animation: floatMessage 5s linear forwards;
            white-space: nowrap;
            z-index: 2001;
        }
        
        @keyframes floatMessage {
            0% {
                transform: translateY(100vh) scale(0.5);
                opacity: 0;
            }
            10% {
                transform: translateY(80vh) scale(1);
                opacity: 1;
            }
            90% {
                transform: translateY(20vh) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(0) scale(0.5);
                opacity: 0;
            }
        }
        
        .name-highlight {
            color: #ff6b6b;
            font-size: 1.2em;
            font-weight: 800;
            text-shadow: 0 0 20px #ff6b6b;
        }
        
        .close-blessing {
            position: absolute;
            top: 20px;
            right: 20px;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            font-size: 2em;
            cursor: pointer;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2002;
            transition: all 0.3s ease;
        }
        
        .close-blessing:hover {
            background: rgba(255, 255, 255, 0.4);
            transform: scale(1.1);
        }
    `;
    document.head.appendChild(blessingStyle);
    
    // 添加关闭按钮
    const closeButton = document.createElement('button');
    closeButton.className = 'close-blessing';
    closeButton.innerHTML = '×';
    closeButton.addEventListener('click', function() {
        fullscreenEffect.style.display = 'none';
        fullscreenEffect.innerHTML = '';
        document.head.removeChild(blessingStyle);
    });
    fullscreenEffect.appendChild(closeButton);
    
    // 创建大量祝福消息
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFloatingMessage(name, birthdayMessages, i);
        }, i * 200);
    }
    
    // 持续生成新的消息
    const messageInterval = setInterval(() => {
        if (fullscreenEffect.style.display === 'block') {
            createFloatingMessage(name, birthdayMessages, Math.random() * 1000);
        } else {
            clearInterval(messageInterval);
        }
    }, 500);
}

// 创建浮动祝福消息
function createFloatingMessage(name, messages, index) {
    const fullscreenEffect = document.getElementById('fullscreenEffect');
    const message = document.createElement('div');
    message.className = 'blessing-message';
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    const leftPosition = Math.random() * 90 + 5; // 5% 到 95%
    const animationDuration = Math.random() * 3 + 3; // 3到6秒
    
    // 随机决定是否包含名字
    const includeName = Math.random() > 0.7;
    let displayText = randomMessage;
    
    if (includeName) {
        displayText = randomMessage.replace('寿星', `<span class="name-highlight">${name}</span>`);
    }
    
    message.innerHTML = displayText;
    message.style.left = leftPosition + '%';
    message.style.animationDuration = animationDuration + 's';
    message.style.fontSize = (Math.random() * 1 + 1.5) + 'em'; // 1.5em 到 2.5em
    
    // 随机颜色
    const colors = ['#ff6b6b', '#ffa726', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
    message.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    fullscreenEffect.appendChild(message);
    
    // 自动移除消息
    setTimeout(() => {
        if (message.parentNode) {
            message.parentNode.removeChild(message);
        }
    }, animationDuration * 1000);
}

// 打字机效果函数
function typeWriter(element, text, speed) {
    element.innerHTML = '';
    let i = 0;
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// 照片画廊功能
function initPhotoGallery() {
    const photoFrames = document.querySelectorAll('.photo-frame');
    
    photoFrames.forEach((frame, index) => {
        frame.addEventListener('click', function() {
            // 创建模态框显示大图
            createModal(index);
        });
        
        // 添加悬停动画
        frame.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        frame.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// 创建模态框
function createModal(photoIndex) {
    const modal = document.createElement('div');
    modal.className = 'photo-modal';
    
    const imageFiles = ['1.png', '2.png', '3.png'];
    const captions = ['开心的笑容', '美好时光', '珍贵回忆'];
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <div class="modal-photo" style="background-image: url('${imageFiles[photoIndex]}'); background-size: cover; background-position: center;"></div>
            <div class="modal-caption">${captions[photoIndex]}</div>
        </div>
    `;
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .photo-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        .modal-content {
            background: white;
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            max-width: 500px;
            position: relative;
        }
        .close-modal {
            position: absolute;
            top: 10px;
            right: 15px;
            font-size: 2em;
            cursor: pointer;
            color: #666;
        }
        .modal-photo {
            width: 300px;
            height: 300px;
            border-radius: 10px;
            margin: 20px auto;
            position: relative;
        }
        .modal-caption {
            font-size: 1.2em;
            font-weight: 600;
            color: #333;
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // 关闭模态框
    modal.querySelector('.close-modal').addEventListener('click', function() {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    // 点击背景关闭
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    });
}

// 烟花效果
function initFireworks() {
    const fireworks = document.querySelector('.fireworks');
    
    // 定期触发烟花
    setInterval(createFirework, 3000);
    
    function createFirework() {
        const firework = document.createElement('div');
        firework.className = 'firework';
        
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight / 2;
        
        firework.style.setProperty('--x', x + 'px');
        firework.style.setProperty('--y', y + 'px');
        
        firework.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: ${getRandomColor()};
            border-radius: 50%;
            animation: firework 2s ease-out forwards;
            left: ${x}px;
            top: 100vh;
        `;
        
        fireworks.appendChild(firework);
        
        // 创建爆炸效果
        setTimeout(() => {
            createExplosion(x, y);
            firework.remove();
        }, 1800);
    }
    
    function createExplosion(x, y) {
        const colors = ['#ff6b6b', '#ffa726', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 100 + 50;
            
            particle.style.cssText = `
                position: absolute;
                width: 3px;
                height: 3px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                left: ${x}px;
                top: ${y}px;
                animation: explosion 1s ease-out forwards;
            `;
            
            particle.style.setProperty('--angle', angle);
            particle.style.setProperty('--distance', distance + 'px');
            
            fireworks.appendChild(particle);
            
            setTimeout(() => particle.remove(), 1000);
        }
    }
    
    // 添加爆炸动画样式
    const explosionStyle = document.createElement('style');
    explosionStyle.textContent = `
        @keyframes explosion {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: 
                    translate(
                        calc(cos(var(--angle)) * var(--distance)), 
                        calc(sin(var(--angle)) * var(--distance))
                    ) 
                    scale(0);
                opacity: 0;
            }
        }
        @keyframes firework {
            0% {
                transform: translateY(0);
                opacity: 1;
            }
            100% {
                transform: translateY(var(--y));
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(explosionStyle);
}

// 随机颜色生成
function getRandomColor() {
    const colors = ['#ff6b6b', '#ffa726', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// 庆祝动画
function celebrate() {
    // 添加confetti效果
    createConfetti();
    
    // 震动蛋糕动画
    const cake = document.querySelector('.cake');
    cake.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        cake.style.animation = 'float 3s ease-in-out infinite';
    }, 500);
    
    // 添加shake动画
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0) rotate(0deg); }
            25% { transform: translateX(-5px) rotate(-2deg); }
            50% { transform: translateX(5px) rotate(2deg); }
            75% { transform: translateX(-5px) rotate(-2deg); }
        }
    `;
    document.head.appendChild(shakeStyle);
}

// Confetti效果
function createConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1000;
    `;
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.innerHTML = ['🎉', '🎊', '✨', '🎈', '🎂'][Math.floor(Math.random() * 5)];
        
        confetti.style.cssText = `
            position: absolute;
            font-size: 1.5em;
            left: ${Math.random() * 100}vw;
            animation: confettiFall ${Math.random() * 3 + 2}s linear forwards;
            animation-delay: ${Math.random() * 2}s;
        `;
        
        confettiContainer.appendChild(confetti);
    }
    
    document.body.appendChild(confettiContainer);
    
    // 添加confetti动画样式
    const confettiStyle = document.createElement('style');
    confettiStyle.textContent = `
        @keyframes confettiFall {
            0% {
                transform: translateY(-100px) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(confettiStyle);
    
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
        document.head.removeChild(confettiStyle);
    }, 5000);
}

// 页面加载动画
function animatePageLoad() {
    const elements = document.querySelectorAll('.header, .photo-gallery, .greeting-card, .fullscreen-blessing');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // 蜡烛闪烁动画
    const flame = document.querySelector('.flame');
    setInterval(() => {
        flame.style.opacity = Math.random() * 0.5 + 0.5;
    }, 300);
}

// 添加鼠标跟随效果
document.addEventListener('mousemove', function(e) {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 6px;
        height: 6px;
        background: ${getRandomColor()};
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        animation: cursorFade 1s ease-out forwards;
    `;
    
    document.body.appendChild(cursor);
    
    setTimeout(() => {
        if (cursor.parentNode) {
            document.body.removeChild(cursor);
        }
    }, 1000);
});

// 添加光标动画样式
const cursorStyle = document.createElement('style');
cursorStyle.textContent = `
    @keyframes cursorFade {
        0% {
            transform: scale(1);
            opacity: 0.8;
        }
        100% {
            transform: scale(3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(cursorStyle);

// 窗口大小变化时重新调整粒子
window.addEventListener('resize', function() {
    if (window.pJSDom && window.pJSDom[0] && window.pJSDom[0].pJS) {
        window.pJSDom[0].pJS.fn.canvasSize();
        window.pJSDom[0].pJS.fn.particlesRefresh();
    }
});