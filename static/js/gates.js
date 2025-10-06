// ملف JavaScript خاص بالبوابات المتحركة

document.addEventListener('DOMContentLoaded', function() {
    initializeGates();
    setupGateAnimations();
    setupGateInteractions();
    setupGateParticles();
});

/**
 * تهيئة البوابات الأساسية
 */
function initializeGates() {
    const gates = document.querySelectorAll('.gate');
    
    gates.forEach((gate, index) => {
        // إضافة تأخير للظهور
        gate.style.animationDelay = `${index * 0.2}s`;
        
        // إضافة معرف فريد
        gate.setAttribute('data-gate-id', index);
        
        // إعداد الأصوات (اختياري)
        setupGateAudio(gate);
    });
}

/**
 * إعداد الرسوم المتحركة المتقدمة للبوابات
 */
function setupGateAnimations() {
    const gates = document.querySelectorAll('.gate');
    
    gates.forEach(gate => {
        const doors = gate.querySelectorAll('.door');
        const content = gate.querySelector('.gate-content');
        const glow = gate.querySelector('.gate-glow');
        
        // تحريك الدخول
        gate.addEventListener('mouseenter', function() {
            animateGateEntry(this);
        });
        
        // تحريك الخروج
        gate.addEventListener('mouseleave', function() {
            animateGateExit(this);
        });
        
        // تحريك النقر
        gate.addEventListener('click', function(e) {
            if (!e.target.classList.contains('gate-link')) {
                animateGateClick(this);
            }
        });
    });
}

/**
 * تحريك دخول البوابة
 */
function animateGateEntry(gate) {
    const doors = gate.querySelectorAll('.door');
    const content = gate.querySelector('.gate-content');
    const glow = gate.querySelector('.gate-glow');
    const icon = gate.querySelector('.gate-icon');
    
    // تحريك الأبواب
    doors[0].style.transform = 'rotateY(-45deg) translateX(-20px)';
    doors[1].style.transform = 'rotateY(45deg) translateX(20px)';
    
    // إظهار المحتوى
    content.style.opacity = '1';
    content.style.transform = 'translateY(0) scale(1)';
    
    // تفعيل التوهج
    glow.style.opacity = '1';
    
    // تحريك الأيقونة
    if (icon) {
        icon.style.transform = 'scale(1.1) rotateY(10deg)';
    }
    
    // إضافة تأثير الاهتزاز الخفيف
    gate.style.animation = 'gateHover 0.6s ease';
    
    // تشغيل الصوت (إن وجد)
    playGateSound(gate, 'enter');
}

/**
 * تحريك خروج البوابة
 */
function animateGateExit(gate) {
    const doors = gate.querySelectorAll('.door');
    const content = gate.querySelector('.gate-content');
    const glow = gate.querySelector('.gate-glow');
    const icon = gate.querySelector('.gate-icon');
    
    // إعادة الأبواب
    doors[0].style.transform = 'rotateY(0deg) translateX(0)';
    doors[1].style.transform = 'rotateY(0deg) translateX(0)';
    
    // إخفاء المحتوى
    content.style.opacity = '0';
    content.style.transform = 'translateY(20px) scale(0.95)';
    
    // إيقاف التوهج
    glow.style.opacity = '0';
    
    // إعادة الأيقونة
    if (icon) {
        icon.style.transform = 'scale(1) rotateY(0deg)';
    }
    
    // إزالة تأثير الاهتزاز
    gate.style.animation = '';
}

/**
 * تحريك نقر البوابة
 */
function animateGateClick(gate) {
    // تأثير النبضة
    gate.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
        gate.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            gate.style.transform = 'scale(1)';
        }, 150);
    }, 100);
    
    // تأثير الموجة
    createRippleEffect(gate, event);
    
    // تشغيل الصوت
    playGateSound(gate, 'click');
}

/**
 * إنشاء تأثير الموجة عند النقر
 */
function createRippleEffect(gate, event) {
    const ripple = document.createElement('div');
    ripple.className = 'gate-ripple';
    
    const rect = gate.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    gate.appendChild(ripple);
    
    // إزالة التأثير بعد انتهاء الرسوم المتحركة
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

/**
 * إعداد التفاعلات المتقدمة للبوابات
 */
function setupGateInteractions() {
    const gates = document.querySelectorAll('.gate');
    
    gates.forEach(gate => {
        // تتبع حركة الماوس للتأثير ثلاثي الأبعاد
        gate.addEventListener('mousemove', function(e) {
            handleMouseMove(this, e);
        });
        
        // إعادة تعيين التأثير عند مغادرة الماوس
        gate.addEventListener('mouseleave', function() {
            resetGateTransform(this);
        });
        
        // تأثير اللمس للأجهزة المحمولة
        gate.addEventListener('touchstart', function(e) {
            handleTouchStart(this, e);
        });
        
        gate.addEventListener('touchend', function() {
            handleTouchEnd(this);
        });
    });
}

/**
 * معالجة حركة الماوس للتأثير ثلاثي الأبعاد
 */
function handleMouseMove(gate, event) {
    const rect = gate.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / centerY * -10;
    const rotateY = (x - centerX) / centerX * 10;
    
    gate.style.transform = `
        perspective(1000px) 
        rotateX(${rotateX}deg) 
        rotateY(${rotateY}deg) 
        translateY(-10px) 
        scale(1.02)
    `;
    
    // تحريك الجسيمات
    moveParticles(gate, x, y);
}

/**
 * إعادة تعيين تحويل البوابة
 */
function resetGateTransform(gate) {
    gate.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
}

/**
 * معالجة بداية اللمس
 */
function handleTouchStart(gate, event) {
    gate.classList.add('touched');
    
    // منع التمرير أثناء التفاعل
    event.preventDefault();
    
    // تأثير النبضة
    gate.style.transform = 'scale(0.98)';
}

/**
 * معالجة نهاية اللمس
 */
function handleTouchEnd(gate) {
    gate.classList.remove('touched');
    gate.style.transform = 'scale(1)';
}

/**
 * إعداد الجسيمات المتحركة
 */
function setupGateParticles() {
    const gates = document.querySelectorAll('.gate');
    
    gates.forEach(gate => {
        createParticleSystem(gate);
    });
}

/**
 * إنشاء نظام الجسيمات للبوابة
 */
function createParticleSystem(gate) {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'particle-container';
    gate.appendChild(particleContainer);
    
    // إنشاء جسيمات متعددة
    for (let i = 0; i < 20; i++) {
        createParticle(particleContainer, gate);
    }
}

/**
 * إنشاء جسيم واحد
 */
function createParticle(container, gate) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // تحديد لون الجسيم حسب نوع البوابة
    const gateType = gate.classList[1]; // programming-gate, ai-gate, etc.
    particle.classList.add(`particle-${gateType.split('-')[0]}`);
    
    // موضع عشوائي
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // حجم عشوائي
    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    // تأخير عشوائي للرسوم المتحركة
    particle.style.animationDelay = Math.random() * 3 + 's';
    
    container.appendChild(particle);
    
    // تحريك الجسيم
    animateParticle(particle);
}

/**
 * تحريك الجسيم
 */
function animateParticle(particle) {
    const duration = Math.random() * 3000 + 2000; // 2-5 ثواني
    
    particle.animate([
        {
            transform: 'translateY(0px) scale(0)',
            opacity: 0
        },
        {
            transform: 'translateY(-20px) scale(1)',
            opacity: 1,
            offset: 0.1
        },
        {
            transform: 'translateY(-40px) scale(1)',
            opacity: 0.8,
            offset: 0.9
        },
        {
            transform: 'translateY(-60px) scale(0)',
            opacity: 0
        }
    ], {
        duration: duration,
        iterations: Infinity,
        easing: 'ease-in-out'
    });
}

/**
 * تحريك الجسيمات مع حركة الماوس
 */
function moveParticles(gate, mouseX, mouseY) {
    const particles = gate.querySelectorAll('.particle');
    
    particles.forEach(particle => {
        const rect = particle.getBoundingClientRect();
        const particleX = rect.left + rect.width / 2;
        const particleY = rect.top + rect.height / 2;
        
        const deltaX = mouseX - particleX;
        const deltaY = mouseY - particleY;
        
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const force = Math.max(0, 100 - distance) / 100;
        
        const moveX = deltaX * force * 0.1;
        const moveY = deltaY * force * 0.1;
        
        particle.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
}

/**
 * إعداد الأصوات للبوابات (اختياري)
 */
function setupGateAudio(gate) {
    // يمكن إضافة ملفات صوتية لاحقاً
    gate.audioContext = {
        enter: null, // ملف صوت الدخول
        click: null, // ملف صوت النقر
        exit: null   // ملف صوت الخروج
    };
}

/**
 * تشغيل صوت البوابة
 */
function playGateSound(gate, type) {
    // يمكن تطوير هذه الدالة لتشغيل الأصوات
    if (gate.audioContext && gate.audioContext[type]) {
        // تشغيل الصوت
        console.log(`تشغيل صوت ${type} للبوابة`);
    }
}

/**
 * إضافة تأثيرات CSS إضافية
 */
function addGateStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .gate-ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            z-index: 10;
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes gateHover {
            0%, 100% { transform: translateY(-10px) scale(1.02); }
            50% { transform: translateY(-12px) scale(1.02); }
        }
        
        .particle-container {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            pointer-events: none;
            overflow: hidden;
        }
        
        .particle {
            position: absolute;
            border-radius: 50%;
            pointer-events: none;
            opacity: 0;
        }
        
        .particle-programming {
            background: radial-gradient(circle, #0066ff, #4d94ff);
            box-shadow: 0 0 10px rgba(0, 102, 255, 0.5);
        }
        
        .particle-ai {
            background: radial-gradient(circle, #8c29d9, #b366e6);
            box-shadow: 0 0 10px rgba(140, 41, 217, 0.5);
        }
        
        .particle-security {
            background: radial-gradient(circle, #006600, #4d994d);
            box-shadow: 0 0 10px rgba(0, 102, 0, 0.5);
        }
        
        .particle-productivity {
            background: radial-gradient(circle, #ffa500, #ffd700);
            box-shadow: 0 0 10px rgba(255, 165, 0, 0.5);
        }
        
        .gate.touched {
            transition: transform 0.1s ease;
        }
        
        @media (max-width: 768px) {
            .particle {
                display: none;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// تطبيق الأنماط الإضافية
addGateStyles();

// تصدير الدوال للاستخدام العام
window.GateAnimations = {
    animateGateEntry,
    animateGateExit,
    animateGateClick,
    createRippleEffect
};