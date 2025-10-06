// Handwriting Animation JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize handwriting animation
    initHandwritingAnimation();
    
    // Add intersection observer for animation trigger
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startHandwritingAnimation(entry.target);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all handwriting text elements
    const handwritingElements = document.querySelectorAll('.handwriting-text');
    handwritingElements.forEach(element => {
        observer.observe(element);
    });
});

function initHandwritingAnimation() {
    const handwritingElements = document.querySelectorAll('.handwriting-text');
    
    handwritingElements.forEach((element, index) => {
        // Set initial state - keep text visible
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        element.style.color = 'white';
        
        // Add data attributes for animation control
        element.setAttribute('data-animated', 'false');
        element.setAttribute('data-index', index);
    });
}

function startHandwritingAnimation(element) {
    if (element.getAttribute('data-animated') === 'true') return;
    
    const index = parseInt(element.getAttribute('data-index'));
    const delay = index * 500; // Stagger animations
    
    setTimeout(() => {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
        element.style.color = 'white';
        element.setAttribute('data-animated', 'true');
        
        // Ensure text remains visible after animation
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.visibility = 'visible';
        }, 1000);
    }, delay);
}

// Add dynamic CSS for cursor blinking
const style = document.createElement('style');
style.textContent = `
    @keyframes cursorBlink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
    }
    
    .writing-cursor {
        display: inline-block;
        animation: cursorBlink 0.8s infinite;
    }
    
    /* Enhanced handwriting effects */
    .handwriting-text span {
        position: relative;
    }
    
    .handwriting-text span::after {
        content: '';
        position: absolute;
        bottom: -2px;
        left: 0;
        width: 0;
        height: 1px;
        background: var(--accent-color);
        animation: underlineGrow 0.3s ease-out forwards;
        animation-delay: 0.1s;
    }
    
    @keyframes underlineGrow {
        0% { width: 0; opacity: 0; }
        100% { width: 100%; opacity: 0.6; }
    }
    
    /* Pen trail effect */
    .handwriting-text {
        position: relative;
    }
    
    .handwriting-text::before {
        content: '';
        position: absolute;
        top: 50%;
        left: -10px;
        width: 8px;
        height: 8px;
        background: radial-gradient(circle, var(--accent-color), transparent);
        border-radius: 50%;
        opacity: 0;
        animation: penTrail 0.5s ease-out;
        pointer-events: none;
    }
    
    @keyframes penTrail {
        0% {
            opacity: 0.8;
            transform: translateX(-20px) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateX(0) scale(0.5);
        }
    }
    
    /* Arabic text specific enhancements */
    .handwriting-text[data-text*="مرحباً"],
    .handwriting-text[data-text*="شلبي"],
    .handwriting-text[data-text*="بوابتك"] {
        font-family: 'Amiri', 'Noto Sans Arabic', serif;
        font-weight: 400;
        letter-spacing: 1px;
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
        .handwriting-text span {
            font-size: inherit;
        }
    }
    
    @media (max-width: 480px) {
        .handwriting-text {
            letter-spacing: 0.5px;
        }
    }
`;

document.head.appendChild(style);

// Add hover effects for handwriting text
document.addEventListener('DOMContentLoaded', function() {
    const handwritingElements = document.querySelectorAll('.handwriting-text');
    
    handwritingElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.textShadow = '0 0 15px rgba(var(--accent-color-rgb), 0.4)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.textShadow = '0 0 10px rgba(var(--accent-color-rgb), 0.3)';
        });
    });
});