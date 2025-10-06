// AI Text Animation JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Typewriter effect for AI-related text
    function typewriterEffect(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function typeChar() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeChar, speed);
            }
        }
        
        typeChar();
    }
    
    // Enhanced particle system
    function createAIParticles() {
        const particleContainer = document.querySelector('.ai-particles');
        if (!particleContainer) return;
        
        // Create additional dynamic particles
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('span');
            particle.className = 'dynamic-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 4 + 's';
            particle.style.animationDuration = (3 + Math.random() * 2) + 's';
            particleContainer.appendChild(particle);
        }
    }
    
    // AI text reveal animation
    function revealAIText() {
        const aiHighlight = document.querySelector('.ai-highlight');
        const aiEmphasis = document.querySelector('.ai-emphasis');
        
        if (aiHighlight) {
            // Add pulsing effect to AI highlight
            aiHighlight.addEventListener('animationend', function(e) {
                if (e.animationName === 'fadeInUp') {
                    aiHighlight.classList.add('ai-pulse');
                }
            });
        }
        
        if (aiEmphasis) {
            // Add typing cursor effect
            aiEmphasis.addEventListener('animationend', function(e) {
                if (e.animationName === 'fadeInUp') {
                    aiEmphasis.classList.add('typing-cursor');
                    
                    // Remove cursor after 3 seconds
                    setTimeout(() => {
                        aiEmphasis.classList.remove('typing-cursor');
                    }, 3000);
                }
            });
        }
    }
    
    // Neural network connection effect
    function createNeuralConnections() {
        const heroDescription = document.querySelector('.hero-description');
        if (!heroDescription) return;
        
        const connections = document.createElement('div');
        connections.className = 'neural-connections';
        
        // Create connection lines
        for (let i = 0; i < 3; i++) {
            const line = document.createElement('div');
            line.className = 'neural-line';
            line.style.animationDelay = i * 0.5 + 's';
            connections.appendChild(line);
        }
        
        heroDescription.appendChild(connections);
    }
    
    // Intersection Observer for triggering animations
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-ai-text');
                
                // Trigger specific AI animations
                if (entry.target.classList.contains('hero-description')) {
                    setTimeout(() => {
                        createAIParticles();
                        revealAIText();
                        createNeuralConnections();
                    }, 1000);
                }
            }
        });
    }, observerOptions);
    
    // Observe the hero description
    const heroDescription = document.querySelector('.hero-description');
    if (heroDescription) {
        observer.observe(heroDescription);
    }
    
    // Add hover effects to AI-related text
    const aiElements = document.querySelectorAll('.ai-highlight, .ai-emphasis');
    aiElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Initialize animations
    setTimeout(() => {
        const descriptionParts = document.querySelectorAll('.description-part');
        descriptionParts.forEach((part, index) => {
            part.style.animationDelay = (index * 0.5 + 0.5) + 's';
        });
    }, 100);
});

// Utility function for smooth text reveal
function smoothTextReveal(selector, delay = 0) {
    const element = document.querySelector(selector);
    if (!element) return;
    
    setTimeout(() => {
        element.classList.add('text-revealed');
    }, delay);
}