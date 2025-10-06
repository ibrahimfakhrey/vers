// Gates Animation JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const gateMinis = document.querySelectorAll('.gate-mini');
    const centralHub = document.querySelector('.central-hub');
    
    // Add click functionality to mini gates
    gateMinis.forEach(gate => {
        gate.addEventListener('click', function() {
            const gateType = this.dataset.gate;
            
            // Add click animation
            this.style.transform += ' scale(0.95)';
            setTimeout(() => {
                this.style.transform = this.style.transform.replace(' scale(0.95)', '');
            }, 150);
            
            // Navigate to the corresponding gate
            switch(gateType) {
                case 'programming':
                    window.location.href = '/programming/';
                    break;
                case 'ai':
                    window.location.href = '/ai/';
                    break;
                case 'security':
                    window.location.href = '/security/';
                    break;
                case 'productivity':
                    window.location.href = '/productivity/';
                    break;
            }
        });
        
        // Add hover sound effect (optional)
        gate.addEventListener('mouseenter', function() {
            // You can add a subtle sound effect here if desired
            this.style.transform += ' scale(1.05)';
        });
        
        gate.addEventListener('mouseleave', function() {
            this.style.transform = this.style.transform.replace(' scale(1.05)', '');
        });
    });
    
    // Add central hub click functionality
    if (centralHub) {
        centralHub.addEventListener('click', function() {
            // Scroll to gates section
            const gatesSection = document.getElementById('gates');
            if (gatesSection) {
                gatesSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Intersection Observer for entrance animations
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe the gates animation container
    const gatesAnimation = document.querySelector('.gates-preview-animation');
    if (gatesAnimation) {
        observer.observe(gatesAnimation);
    }
    
    // Add staggered entrance animation for gates
    setTimeout(() => {
        gateMinis.forEach((gate, index) => {
            setTimeout(() => {
                gate.classList.add('entrance-animation');
            }, index * 200);
        });
    }, 500);
});

// Smooth scrolling functions
function scrollToGates() {
    const gatesSection = document.getElementById('gates');
    if (gatesSection) {
        gatesSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function scrollToBenefits() {
    const benefitsSection = document.getElementById('benefits');
    if (benefitsSection) {
        benefitsSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}