// Application Data
const applicationData = {
    memories: [
        {
            title: "First Meeting",
            date: "A magical day",
            description: "The day I met my Baby, and my world changed forever ❤️",
            image: "placeholder-couple-1.jpg"
        },
        {
            title: "First Chat",
            date: "Hearts connected",
            description: "Our first conversation that lasted for hours, Baby 💕",
            image: "placeholder-couple-2.jpg"
        },
        {
            title: "First Date",
            date: "Perfect evening",
            description: "The most beautiful evening with the most beautiful girl, my Baby ✨",
            image: "placeholder-couple-3.jpg"
        },
        {
            title: "Special Moments",
            date: "Every day",
            description: "Every moment with Baby is special and unforgettable 💖",
            image: "placeholder-couple-4.jpg"
        }
    ],
    loveQuotes: [
        "Baby, you are my sunshine on cloudy days ☀️💕",
        "In your eyes, I found my home, Baby ❤️",
        "You make my heart skip beats, Baby 💓",
        "Every love song makes sense with you, Baby 🎵💖",
        "You are my favorite notification, Baby 📱💕",
        "Baby, you are the reason I believe in love ✨❤️",
        "With you, every day feels like Valentine's Day, Baby 🌹",
        "You are my always and forever, Baby 💍💕"
    ],
    chatResponses: [
        "I miss you too, Baby 💕",
        "You're my whole world ❤️",
        "I love you more than words can say 💖",
        "You make me so happy, Baby ✨",
        "Can't wait to see you again 🥰",
        "You're the most beautiful girl ever, Baby 🌹",
        "My heart beats only for you 💓",
        "Forever and always, Baby 💕"
    ],
    wishes: [
        "Travel the world with you 🌍❤️",
        "Wake up next to you every morning ☀️💕",
        "Grow old together, Baby 👵👴💖",
        "Share a thousand more sunsets 🌅",
        "Make you smile every single day 😊💕",
        "Create beautiful memories together ✨",
        "Dance in the rain with you 🌧️💃",
        "Be your forever person, Baby 💍"
    ],
    compliments: [
        "Cutest smile ever 💖",
        "Most beautiful eyes, Baby 👀✨",
        "Perfect laugh that melts my heart 😍",
        "Sweetest voice I've ever heard 🎵💕",
        "Most caring heart, Baby ❤️",
        "Brightest personality ⭐💖",
        "Most amazing girlfriend ever 🥰",
        "My perfect Baby 💕✨"
    ]
};

// Global Variables
let currentSlide = 0;
let slideInterval;
let isPlaying = false;
let heartGameActive = false;
let heartGameScore = 0;
let secretCode = [];
let targetCode = ['B', 'A', 'B', 'Y'];
let mouseX = 0;
let mouseY = 0;
let isDarkTheme = true;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupNavigation();
    setupThemeToggle();
    setupExploreButton();
    setupInputFields();
});

function initializeApp() {
    // Initialize all components
    initTypewriter();
    initFloatingHearts();
    initSlider();
    initMusicPlayer();
    initSparkles();
    initConstellation();
    initHeartParticles();
    initCountdown();
    initSecretCode();
    initLoveQuote();
    initCompliment();
    initNotes();
    initLoveProgress();
    
    // Set up mouse tracking for heart particles
    document.addEventListener('mousemove', trackMouse);
    document.addEventListener('click', createHeartBurst);
    
    // Load saved notes
    loadNotes();
    
    // Start animations
    requestAnimationFrame(animate);
    
    // Initialize scroll animations
    setTimeout(handleScrollAnimations, 1000);
}

// Fixed Navigation Setup
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Fixed Theme Toggle
function setupThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const icon = document.querySelector('.theme-icon');
    
    if (toggle && icon) {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            isDarkTheme = !isDarkTheme;
            
            if (isDarkTheme) {
                document.body.removeAttribute('data-theme');
                icon.textContent = '🌙';
            } else {
                document.body.setAttribute('data-theme', 'light');
                icon.textContent = '🌸';
            }
        });
    }
}

// Fixed Explore Button
function setupExploreButton() {
    const exploreBtn = document.querySelector('.explore-btn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const gallerySection = document.querySelector('#gallery');
            if (gallerySection) {
                gallerySection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
}

// Fixed Input Fields
function setupInputFields() {
    // Fix love calculator inputs
    const name1Input = document.getElementById('name1');
    const name2Input = document.getElementById('name2');
    
    if (name1Input) {
        name1Input.addEventListener('focus', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            this.style.borderColor = '#C77DFF';
        });
        
        name1Input.addEventListener('blur', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
    }
    
    if (name2Input) {
        name2Input.addEventListener('focus', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            this.style.borderColor = '#C77DFF';
        });
        
        name2Input.addEventListener('blur', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
    }
    
    // Fix chat input
    const chatInput = document.getElementById('chat-text');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
        
        chatInput.addEventListener('focus', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            this.style.borderColor = '#C77DFF';
        });
        
        chatInput.addEventListener('blur', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
        });
    }
    
    // Fix other inputs
    const inputs = document.querySelectorAll('input[type="text"], input[type="password"], textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
            this.style.borderColor = '#C77DFF';
            this.style.boxShadow = '0 0 10px rgba(199, 125, 255, 0.3)';
        });
        
        input.addEventListener('blur', function() {
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            this.style.borderColor = 'rgba(199, 125, 255, 0.5)';
            this.style.boxShadow = 'none';
        });
    });
}

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Typewriter Effect
function initTypewriter() {
    const typewriter = document.getElementById('typewriter');
    const text = "For Amisha… My Baby, My Life, My Forever.";
    let i = 0;
    
    setTimeout(() => {
        function type() {
            if (i < text.length) {
                typewriter.textContent += text.charAt(i);
                i++;
                setTimeout(type, 100);
            }
        }
        type();
    }, 2000);
}

// Floating Hearts
function initFloatingHearts() {
    const heartsContainer = document.getElementById('floating-hearts');
    
    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = ['💖', '💕', '❤️', '💗', '💘'][Math.floor(Math.random() * 5)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 7000);
    }
    
    // Create hearts periodically
    setInterval(createFloatingHeart, 2000);
}

// Gallery Slider
function initSlider() {
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 4000);
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0 || dots.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide += direction;
    
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length === 0 || dots.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Music Player
function initMusicPlayer() {
    const musicToggle = document.getElementById('music-toggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
    }
}

function toggleMusic() {
    const audio = document.getElementById('background-audio');
    const heartIcon = document.querySelector('.heart-icon');
    
    if (audio && heartIcon) {
        if (isPlaying) {
            audio.pause();
            heartIcon.style.animation = 'none';
            isPlaying = false;
        } else {
            audio.play().catch(e => console.log('Audio play failed:', e));
            heartIcon.style.animation = 'heartbeat 2s infinite';
            isPlaying = true;
        }
    }
}

// Sparkles Animation
function initSparkles() {
    const canvas = document.getElementById('sparkles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let sparkles = [];
    
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create sparkles
    function createSparkle() {
        sparkles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            life: 1,
            decay: Math.random() * 0.02 + 0.01
        });
    }
    
    function animateSparkles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Add new sparkles
        if (Math.random() < 0.1) createSparkle();
        
        // Update and draw sparkles
        sparkles = sparkles.filter(sparkle => {
            sparkle.life -= sparkle.decay;
            
            ctx.save();
            ctx.globalAlpha = sparkle.life;
            ctx.fillStyle = '#C77DFF';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#C77DFF';
            
            // Draw star shape
            const spikes = 5;
            const outerRadius = sparkle.size;
            const innerRadius = sparkle.size * 0.5;
            
            ctx.beginPath();
            for (let i = 0; i < spikes * 2; i++) {
                const radius = i % 2 === 0 ? outerRadius : innerRadius;
                const angle = (i * Math.PI) / spikes;
                const x = sparkle.x + Math.cos(angle) * radius;
                const y = sparkle.y + Math.sin(angle) * radius;
                
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.restore();
            
            return sparkle.life > 0;
        });
        
        requestAnimationFrame(animateSparkles);
    }
    
    animateSparkles();
}

// Constellation Animation
function initConstellation() {
    const canvas = document.getElementById('constellation-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let stars = [];
    let connectionProgress = 0;
    
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        createStars();
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Create stars for "AMISHA" constellation
    function createStars() {
        stars = [];
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Define star positions for "AMISHA" shape
        const positions = [
            // A
            {x: centerX - 150, y: centerY - 50}, {x: centerX - 140, y: centerY - 30},
            {x: centerX - 130, y: centerY - 10}, {x: centerX - 120, y: centerY + 10},
            {x: centerX - 140, y: centerY - 10}, {x: centerX - 160, y: centerY - 10},
            
            // M
            {x: centerX - 80, y: centerY + 10}, {x: centerX - 80, y: centerY - 30},
            {x: centerX - 70, y: centerY - 40}, {x: centerX - 60, y: centerY - 30},
            {x: centerX - 60, y: centerY + 10},
            
            // I
            {x: centerX - 20, y: centerY - 40}, {x: centerX - 20, y: centerY + 10},
            
            // S
            {x: centerX + 20, y: centerY - 40}, {x: centerX + 40, y: centerY - 40},
            {x: centerX + 20, y: centerY - 20}, {x: centerX + 40, y: centerY - 20},
            {x: centerX + 40, y: centerY + 10}, {x: centerX + 20, y: centerY + 10},
            
            // H
            {x: centerX + 80, y: centerY - 40}, {x: centerX + 80, y: centerY + 10},
            {x: centerX + 80, y: centerY - 15}, {x: centerX + 100, y: centerY - 15},
            {x: centerX + 100, y: centerY - 40}, {x: centerX + 100, y: centerY + 10},
            
            // A
            {x: centerX + 140, y: centerY - 50}, {x: centerX + 150, y: centerY - 30},
            {x: centerX + 160, y: centerY - 10}, {x: centerX + 170, y: centerY + 10},
            {x: centerX + 150, y: centerY - 10}, {x: centerX + 130, y: centerY - 10}
        ];
        
        // Add random background stars
        for (let i = 0; i < 100; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 2 + 0.5,
                brightness: Math.random(),
                twinkle: Math.random() * 0.02 + 0.01,
                isConstellation: false
            });
        }
        
        // Add constellation stars
        positions.forEach((pos, index) => {
            stars.push({
                x: pos.x,
                y: pos.y,
                size: 3,
                brightness: 1,
                twinkle: 0.01,
                isConstellation: true,
                index: index
            });
        });
    }
    
    function animateConstellation() {
        // Create starry background
        const gradient = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, canvas.width/2);
        gradient.addColorStop(0, '#000033');
        gradient.addColorStop(1, '#000011');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw stars
        stars.forEach(star => {
            star.brightness += Math.sin(Date.now() * star.twinkle) * 0.1;
            
            ctx.save();
            ctx.globalAlpha = Math.max(0.3, star.brightness);
            
            if (star.isConstellation) {
                ctx.fillStyle = '#5DE2E7';
                ctx.shadowBlur = 15;
                ctx.shadowColor = '#5DE2E7';
            } else {
                ctx.fillStyle = '#ffffff';
                ctx.shadowBlur = 5;
                ctx.shadowColor = '#ffffff';
            }
            
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        
        // Draw connections between constellation stars
        const constellationStars = stars.filter(s => s.isConstellation);
        if (constellationStars.length > 0) {
            ctx.strokeStyle = '#5DE2E7';
            ctx.lineWidth = 2;
            ctx.globalAlpha = 0.6;
            
            for (let i = 0; i < constellationStars.length - 1; i++) {
                if (i < connectionProgress) {
                    ctx.beginPath();
                    ctx.moveTo(constellationStars[i].x, constellationStars[i].y);
                    ctx.lineTo(constellationStars[i + 1].x, constellationStars[i + 1].y);
                    ctx.stroke();
                }
            }
        }
        
        // Slowly connect stars
        connectionProgress += 0.05;
        if (connectionProgress > constellationStars.length) {
            connectionProgress = 0;
        }
        
        requestAnimationFrame(animateConstellation);
    }
    
    createStars();
    animateConstellation();
}

// Love Calculator
function calculateLove() {
    const name1 = document.getElementById('name1').value || 'Me';
    const name2 = document.getElementById('name2').value || 'Amisha';
    const result = document.getElementById('love-result');
    
    if (result) {
        result.innerHTML = `
            <div style="color: #FF6F91; text-shadow: 0 0 15px rgba(255, 111, 145, 0.6);">
                ${name1} + ${name2} = 100% ❤️ Perfect Together!
            </div>
        `;
        result.classList.add('show');
        
        // Create heart burst animation
        createLoveBurst();
    }
}

function createLoveBurst() {
    const container = document.querySelector('.love-calculator');
    if (!container) return;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'absolute';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.transform = 'translate(-50%, -50%)';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1000';
            
            const angle = (i / 20) * Math.PI * 2;
            const distance = 100;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            heart.style.transition = 'all 2s ease-out';
            heart.style.opacity = '0';
            heart.style.transform = `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(0)`;
            
            container.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 2000);
        }, i * 100);
    }
}

// Heart Catching Game
function startHeartGame() {
    if (heartGameActive) return;
    
    heartGameActive = true;
    heartGameScore = 0;
    const scoreElement = document.getElementById('score');
    const startButton = document.getElementById('start-game');
    const messageElement = document.getElementById('game-message');
    
    if (scoreElement) scoreElement.textContent = heartGameScore;
    if (startButton) startButton.disabled = true;
    if (messageElement) messageElement.textContent = '';
    
    const canvas = document.getElementById('heart-game-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    let basket = { x: canvas.width / 2, y: canvas.height - 30, width: 60, height: 30 };
    let hearts = [];
    let gameTime = 30; // 30 seconds
    
    // Update basket position with mouse
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        basket.x = e.clientX - rect.left - basket.width / 2;
        basket.x = Math.max(0, Math.min(basket.x, canvas.width - basket.width));
    });
    
    function createHeart() {
        hearts.push({
            x: Math.random() * (canvas.width - 20),
            y: -20,
            size: 20,
            speed: Math.random() * 2 + 2,
            emoji: ['💖', '💕', '❤️', '💗'][Math.floor(Math.random() * 4)]
        });
    }
    
    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Create hearts
        if (Math.random() < 0.1) createHeart();
        
        // Update and draw hearts
        hearts = hearts.filter(heart => {
            heart.y += heart.speed;
            
            // Check collision with basket
            if (heart.y + heart.size > basket.y && 
                heart.x + heart.size > basket.x && 
                heart.x < basket.x + basket.width) {
                heartGameScore++;
                if (scoreElement) scoreElement.textContent = heartGameScore;
                return false; // Remove heart
            }
            
            // Draw heart
            ctx.font = heart.size + 'px Arial';
            ctx.fillText(heart.emoji, heart.x, heart.y);
            
            return heart.y < canvas.height + 20;
        });
        
        // Draw basket
        ctx.fillStyle = '#C77DFF';
        ctx.fillRect(basket.x, basket.y, basket.width, basket.height);
        ctx.fillStyle = '#FF6F91';
        ctx.fillRect(basket.x + 5, basket.y + 5, basket.width - 10, basket.height - 10);
        
        gameTime -= 1/60;
        
        if (gameTime > 0 && heartGameActive) {
            requestAnimationFrame(gameLoop);
        } else {
            endHeartGame();
        }
    }
    
    gameLoop();
    
    setTimeout(endHeartGame, 30000); // End game after 30 seconds
}

function endHeartGame() {
    heartGameActive = false;
    const startButton = document.getElementById('start-game');
    const messageElement = document.getElementById('game-message');
    
    if (startButton) startButton.disabled = false;
    
    if (messageElement) {
        if (heartGameScore > 10) {
            messageElement.textContent = 'Baby, you already caught my heart 💖';
        } else {
            messageElement.textContent = 'You caught ' + heartGameScore + ' hearts! Try again, Baby 💕';
        }
        messageElement.classList.add('show');
        
        setTimeout(() => {
            messageElement.classList.remove('show');
        }, 5000);
    }
}

// Stone Crusher
function crushStone() {
    const stone = document.getElementById('stone-block');
    const message = document.getElementById('crusher-message');
    
    if (stone) {
        stone.classList.add('breaking');
        
        setTimeout(() => {
            stone.style.background = 'linear-gradient(45deg, #FF6F91, #C77DFF)';
            stone.innerHTML = '💖 LOVE WINS! 💖';
            stone.style.boxShadow = '0 0 30px rgba(255, 111, 145, 0.8)';
            
            if (message) {
                message.textContent = 'My love crushes all barriers! 💕';
                message.classList.add('show');
            }
            
            // Reset after 3 seconds
            setTimeout(() => {
                stone.style.background = 'linear-gradient(45deg, #666, #999)';
                stone.innerHTML = 'Click to break with love!';
                stone.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.5)';
                stone.classList.remove('breaking');
                if (message) message.classList.remove('show');
            }, 3000);
        }, 500);
    }
}

// Anniversary Countdown
function initCountdown() {
    const startDate = new Date('2025-07-30T01:00:00'); // Start date
    const maxDays = 1000; // Maximum days to count

    function updateCountdown() {
        const now = new Date().getTime();
        let timeTogether = now - startDate.getTime();

        // Convert milliseconds to days, hours, minutes, seconds
        let days = Math.floor(timeTogether / (1000 * 60 * 60 * 24));
        if (days > maxDays) days = maxDays; // Cap at 31 days

        const hours = Math.floor((timeTogether % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeTogether % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeTogether % (1000 * 60)) / 1000);

        // Update HTML elements
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Fireworks animation
    initFireworks();
}


function initFireworks() {
    const canvas = document.getElementById('fireworks-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let fireworks = [];
    
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    function createFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.5;
        const particles = [];
        
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 1,
                decay: Math.random() * 0.02 + 0.01,
                color: ['#FF6F91', '#C77DFF', '#5DE2E7'][Math.floor(Math.random() * 3)]
            });
        }
        
        fireworks.push({
            particles: particles,
            life: 1
        });
    }
    
    function animateFireworks() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Create new firework occasionally
        if (Math.random() < 0.03) createFirework();
        
        fireworks = fireworks.filter(firework => {
            firework.particles = firework.particles.filter(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.vy += 0.1; // gravity
                particle.life -= particle.decay;
                
                ctx.save();
                ctx.globalAlpha = particle.life;
                ctx.fillStyle = particle.color;
                ctx.shadowBlur = 10;
                ctx.shadowColor = particle.color;
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, 3, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
                
                return particle.life > 0;
            });
            
            return firework.particles.length > 0;
        });
        
        requestAnimationFrame(animateFireworks);
    }
    
    animateFireworks();
}

// Love Quotes
function initLoveQuote() {
    generateNewQuote();
}

function generateNewQuote() {
    const quote = applicationData.loveQuotes[Math.floor(Math.random() * applicationData.loveQuotes.length)];
    const quoteElement = document.getElementById('daily-quote');
    if (quoteElement) {
        quoteElement.textContent = quote;
    }
}

// Compliments
function initCompliment() {
    generateCompliment();
}

function generateCompliment() {
    const compliment = applicationData.compliments[Math.floor(Math.random() * applicationData.compliments.length)];
    const complimentElement = document.getElementById('daily-compliment');
    if (complimentElement) {
        complimentElement.textContent = compliment;
    }
}

// Notes System
function initNotes() {
    loadNotes();
}

function addNote() {
    const noteInput = document.getElementById('new-note');
    if (!noteInput) return;
    
    const noteText = noteInput.value.trim();
    if (!noteText) return;
    
    const note = {
        id: Date.now(),
        text: noteText,
        date: new Date().toLocaleDateString()
    };
    
    let notes = [];
    try {
        notes = JSON.parse(localStorage.getItem('loveNotes') || '[]');
    } catch (e) {
        notes = [];
    }
    
    notes.unshift(note);
    localStorage.setItem('loveNotes', JSON.stringify(notes));
    
    noteInput.value = '';
    loadNotes();
}

function loadNotes() {
    let notes = [];
    try {
        notes = JSON.parse(localStorage.getItem('loveNotes') || '[]');
    } catch (e) {
        notes = [];
    }
    
    const container = document.getElementById('notes-container');
    if (container) {
        container.innerHTML = notes.map((note, index) => `
            <div class="note-card" style="animation-delay: ${index * 0.1}s">
                <p>${note.text}</p>
                <small>${note.date}</small>
            </div>
        `).join('');
    }
}

// Wish Jar
function addWish() {
    const wish = applicationData.wishes[Math.floor(Math.random() * applicationData.wishes.length)];
    const display = document.getElementById('wishes-display');
    
    if (display) {
        const wishElement = document.createElement('div');
        wishElement.className = 'wish-item';
        wishElement.textContent = wish;
        wishElement.style.animationDelay = Math.random() * 0.5 + 's';
        
        display.appendChild(wishElement);
        
        // Limit to 10 wishes
        const wishes = display.children;
        if (wishes.length > 10) {
            display.removeChild(wishes[0]);
        }
    }
}

// AI Chat
function sendMessage() {
    const input = document.getElementById('chat-text');
    if (!input) return;
    
    const message = input.value.trim();
    if (!message) return;
    
    const messagesContainer = document.getElementById('chat-messages');
    if (!messagesContainer) return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'chat-message user';
    userMessage.textContent = message;
    messagesContainer.appendChild(userMessage);
    
    input.value = '';
    
    // Add bot response after delay
    setTimeout(() => {
        const botMessage = document.createElement('div');
        botMessage.className = 'chat-message bot';
        
        let response;
        if (message.toLowerCase().includes('love')) {
            response = "I love you more, Baby! 💖";
        } else if (message.toLowerCase().includes('miss')) {
            response = applicationData.chatResponses[0];
        } else {
            response = applicationData.chatResponses[Math.floor(Math.random() * applicationData.chatResponses.length)];
        }
        
        botMessage.textContent = response;
        messagesContainer.appendChild(botMessage);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Love Progress
function initLoveProgress() {
    const progressBar = document.getElementById('love-progress');
    if (!progressBar) return;
    
    let progress = 0;
    
    function updateProgress() {
        progress += 0.5;
        if (progress > 100) progress = 95; // Keep it at 95% to show "growing"
        progressBar.style.width = progress + '%';
    }
    
    setInterval(updateProgress, 100);
}

// Secret Code Game
function initSecretCode() {
    document.addEventListener('keydown', handleSecretCode);
}

function handleSecretCode(e) {
    const key = e.key.toUpperCase();
    if (['B', 'A', 'Y'].includes(key)) {
        secretCode.push(key);
        
        const display = document.getElementById('secret-display');
        if (display) {
            const keyElement = document.createElement('span');
            keyElement.className = 'secret-key';
            keyElement.textContent = key;
            display.appendChild(keyElement);
            
            if (secretCode.length > 4) {
                secretCode = secretCode.slice(-4);
                display.innerHTML = '';
                secretCode.forEach(k => {
                    const elem = document.createElement('span');
                    elem.className = 'secret-key';
                    elem.textContent = k;
                    display.appendChild(elem);
                });
            }
            
            if (secretCode.length === 4 && JSON.stringify(secretCode) === JSON.stringify(targetCode)) {
                const secretMessage = document.getElementById('secret-message');
                if (secretMessage) {
                    secretMessage.classList.remove('hidden');
                    createCelebration();
                }
            }
        }
    }
}

function createCelebration() {
    // Create celebration hearts
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '-50px';
            heart.style.fontSize = '30px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.animation = 'floatUp 3s linear forwards';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 3000);
        }, i * 100);
    }
}

// Heart Particles following mouse
function initHeartParticles() {
    const canvas = document.getElementById('heart-particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    function createParticle(x, y) {
        particles.push({
            x: x,
            y: y,
            size: Math.random() * 15 + 5,
            speedX: (Math.random() - 0.5) * 4,
            speedY: (Math.random() - 0.5) * 4,
            life: 1,
            decay: Math.random() * 0.02 + 0.01,
            emoji: ['💖', '💕', '❤️', '💗'][Math.floor(Math.random() * 4)]
        });
    }
    
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles = particles.filter(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.life -= particle.decay;
            particle.speedY += 0.1; // gravity
            
            ctx.save();
            ctx.globalAlpha = particle.life;
            ctx.font = particle.size + 'px Arial';
            ctx.fillText(particle.emoji, particle.x, particle.y);
            ctx.restore();
            
            return particle.life > 0;
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    // Create particles following mouse
    let lastMouseMove = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        const now = Date.now();
        if (now - lastMouseMove > 100) { // Throttle particle creation
            createParticle(mouseX, mouseY);
            lastMouseMove = now;
        }
    });
    
    animateParticles();
}

function trackMouse(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
}

function createHeartBurst(e) {
    // Create burst of hearts at click position
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'fixed';
            heart.style.left = e.clientX + 'px';
            heart.style.top = e.clientY + 'px';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            
            const angle = (i / 15) * Math.PI * 2;
            const distance = 50;
            const endX = Math.cos(angle) * distance;
            const endY = Math.sin(angle) * distance;
            
            heart.style.transition = 'all 1s ease-out';
            heart.style.opacity = '0';
            heart.style.transform = `translate(${endX}px, ${endY}px) scale(0)`;
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.remove();
                }
            }, 1000);
        }, i * 50);
    }
}

// Surprise Gift
function unlockSurprise() {
    const modal = document.getElementById('password-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function checkPassword() {
    const passwordInput = document.getElementById('password-input');
    if (!passwordInput) return;
    
    const password = passwordInput.value.toLowerCase();
    if (password === 'baby') {
        const modal = document.getElementById('password-modal');
        const surprise = document.getElementById('surprise');
        
        if (modal) modal.classList.add('hidden');
        if (surprise) {
            surprise.classList.remove('hidden');
            surprise.scrollIntoView({ behavior: 'smooth' });
        }
        
        createFireworksShow();
    } else {
        alert('Wrong password! Hint: It\'s your nickname 💕');
    }
}

function closeModal() {
    const modal = document.getElementById('password-modal');
    const passwordInput = document.getElementById('password-input');
    
    if (modal) modal.classList.add('hidden');
    if (passwordInput) passwordInput.value = '';
}

function createFireworksShow() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.innerHTML = '🎆';
            firework.style.position = 'fixed';
            firework.style.left = Math.random() * 100 + '%';
            firework.style.top = Math.random() * 100 + '%';
            firework.style.fontSize = '40px';
            firework.style.pointerEvents = 'none';
            firework.style.zIndex = '9999';
            firework.style.animation = 'fireworkBurst 2s ease-out forwards';
            document.body.appendChild(firework);
            
            setTimeout(() => {
                if (firework.parentNode) {
                    firework.remove();
                }
            }, 2000);
        }, i * 200);
    }
}

// Animation loop for continuous effects
function animate() {
    // Any continuous animations can be added here
    requestAnimationFrame(animate);
}

// Add scroll animations for timeline items
function handleScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    const elements = document.querySelectorAll('.timeline-item, .game-card, .diary-card');
    elements.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
}

// Add CSS animations for heart burst and fireworks
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes heartBurst {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(calc(-50% + var(--endX)), calc(-50% + var(--endY))) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(calc(-50% + var(--endX)), calc(-50% + var(--endY))) scale(0);
            opacity: 0;
        }
    }
    
    @keyframes fireworkBurst {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        50% {
            transform: scale(1.5);
            opacity: 1;
        }
        100% {
            transform: scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(dynamicStyles);