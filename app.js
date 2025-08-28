// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initProgressBar();
    initScrollAnimations();
    initStepCards();
    initCharts();
    initSmoothScroll();
});

// Progress Bar Functionality
function initProgressBar() {
    const progressBar = document.getElementById('progressBar');
    
    function updateProgressBar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
    
    window.addEventListener('scroll', updateProgressBar);
    updateProgressBar(); // Initial call
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Step Cards Functionality
function initStepCards() {
    const stepCards = document.querySelectorAll('.step-card');
    
    stepCards.forEach((card, index) => {
        const header = card.querySelector('.step-header');
        const details = card.querySelector('.step-details');
        const toggle = card.querySelector('.step-toggle');
        
        // Ensure details are hidden initially
        if (details) {
            details.style.maxHeight = '0px';
            details.style.overflow = 'hidden';
            details.style.transition = 'max-height 0.3s ease';
        }
        
        // Add click event to header
        if (header) {
            header.addEventListener('click', function(e) {
                e.preventDefault();
                toggleStep(card, index, stepCards);
            });
        }
        
        // Add click event to toggle button
        if (toggle) {
            toggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                toggleStep(card, index, stepCards);
            });
        }
    });
}

function toggleStep(currentCard, currentIndex, allCards) {
    const details = currentCard.querySelector('.step-details');
    const toggle = currentCard.querySelector('.step-toggle');
    const isExpanded = currentCard.classList.contains('expanded');
    
    // Close all other cards
    allCards.forEach((card, index) => {
        if (index !== currentIndex) {
            card.classList.remove('expanded');
            const otherDetails = card.querySelector('.step-details');
            const otherToggle = card.querySelector('.step-toggle');
            
            if (otherDetails) {
                otherDetails.style.maxHeight = '0px';
            }
            if (otherToggle) {
                otherToggle.style.transform = 'rotate(0deg)';
                otherToggle.textContent = '+';
            }
        }
    });
    
    // Toggle current card
    if (isExpanded) {
        // Close current card
        currentCard.classList.remove('expanded');
        if (details) {
            details.style.maxHeight = '0px';
        }
        if (toggle) {
            toggle.style.transform = 'rotate(0deg)';
            toggle.textContent = '+';
        }
    } else {
        // Open current card
        currentCard.classList.add('expanded');
        if (details) {
            // Calculate height needed
            details.style.maxHeight = 'none';
            const height = details.scrollHeight;
            details.style.maxHeight = '0px';
            
            // Animate to full height
            setTimeout(() => {
                details.style.maxHeight = height + 'px';
            }, 10);
        }
        if (toggle) {
            toggle.style.transform = 'rotate(45deg)';
            toggle.textContent = '×';
        }
    }
}

// Charts Initialization
function initCharts() {
    // Survey Results Chart
    const surveyCtx = document.getElementById('surveyChart');
    if (surveyCtx) {
        createSurveyChart(surveyCtx);
    }
}

function createSurveyChart(ctx) {
    // Survey data from the provided JSON
    const surveyData = {
        labels: [
            'Conoce técnica correcta',
            'Realiza mensualmente', 
            'Sabe cuándo realizarlo',
            'Conoce signos alarma',
            'Información médica',
            'Seguridad al realizarlo',
            'Consulta ante dudas',
            'Conoce factores riesgo'
        ],
        datasets: [{
            label: 'Porcentaje (%)',
            data: [58.8, 41.2, 67.5, 72.3, 46.0, 34.1, 84.2, 63.7],
            backgroundColor: [
                '#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', 
                '#5D878F', '#DB4545', '#D2BA4C', '#964325'
            ],
            borderColor: [
                '#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', 
                '#5D878F', '#DB4545', '#D2BA4C', '#964325'
            ],
            borderWidth: 2,
            borderRadius: 4,
            borderSkipped: false
        }]
    };

    new Chart(ctx, {
        type: 'bar',
        data: surveyData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: false
                },
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(233, 30, 99, 0.9)',
                    titleColor: 'white',
                    bodyColor: 'white',
                    borderColor: '#E91E63',
                    borderWidth: 1,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return context.parsed.y + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        },
                        color: '#666666',
                        font: {
                            size: 12
                        }
                    },
                    grid: {
                        color: 'rgba(233, 30, 99, 0.1)',
                        drawBorder: false
                    },
                    border: {
                        display: false
                    }
                },
                x: {
                    ticks: {
                        color: '#666666',
                        font: {
                            size: 10
                        },
                        maxRotation: 45,
                        minRotation: 0
                    },
                    grid: {
                        display: false
                    },
                    border: {
                        display: false
                    }
                }
            },
            animation: {
                duration: 1500,
                easing: 'easeInOutQuart'
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// Smooth Scroll for Navigation
function initSmoothScroll() {
    // Handle anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add scroll-to-top functionality
function addScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border: none;
        border-radius: 50%;
        background: linear-gradient(135deg, #E91E63, #AD1457);
        color: white;
        font-size: 20px;
        font-weight: bold;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(233, 30, 99, 0.3);
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 400) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top on click
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
}

// Initialize additional functionality
document.addEventListener('DOMContentLoaded', function() {
    addScrollToTop();
    initCardHoverEffects();
    
    // Add page fade-in effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Card hover effects
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.stat-card, .step-card, .warning-card, .info-card, .comparison-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('step-card')) {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = '0 8px 25px rgba(233, 30, 99, 0.15)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('step-card')) {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '';
            }
        });
    });
}

// Intersection Observer for counting animation
function initCountingAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number, .comparison-number, .insight-stat');
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateNumber(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, {
        threshold: 0.5
    });
    
    statNumbers.forEach(number => {
        countObserver.observe(number);
    });
}

function animateNumber(element) {
    const text = element.textContent;
    const number = parseFloat(text.replace(/[^\d.]/g, ''));
    
    if (isNaN(number)) return;
    
    const suffix = text.replace(/[\d.]/g, '');
    const duration = 1500;
    const steps = 60;
    const stepValue = number / steps;
    let current = 0;
    let step = 0;
    
    const timer = setInterval(() => {
        current += stepValue;
        step++;
        
        if (step >= steps) {
            current = number;
            clearInterval(timer);
        }
        
        element.textContent = Math.floor(current).toLocaleString() + suffix;
    }, duration / steps);
}

// Initialize counting animation
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        initCountingAnimation();
    }, 500);
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events for better performance
window.addEventListener('scroll', throttle(function() {
    // Additional scroll-based functionality can be added here
}, 16)); // ~60fps

// Handle window resize
window.addEventListener('resize', function() {
    // Charts automatically resize due to responsive: true
    // Additional resize logic can be added here if needed
});

// Keyboard accessibility for step cards
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focused = document.activeElement;
        if (focused.classList.contains('step-header') || focused.classList.contains('step-toggle')) {
            e.preventDefault();
            focused.click();
        }
    }
});

// Add focus styles for accessibility
document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        .step-header:focus,
        .step-toggle:focus {
            outline: 2px solid #E91E63;
            outline-offset: 2px;
        }
        
        .scroll-to-top:focus {
            outline: 2px solid white;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
});

// Loading state for charts
function showChartLoading() {
    const chartContainers = document.querySelectorAll('.chart-container');
    
    chartContainers.forEach(container => {
        const canvas = container.querySelector('canvas');
        if (canvas) {
            const loadingDiv = document.createElement('div');
            loadingDiv.className = 'chart-loading';
            loadingDiv.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(255, 255, 255, 0.9);
                padding: 1rem 2rem;
                border-radius: 8px;
                font-size: 0.9rem;
                color: #E91E63;
                font-weight: 500;
                z-index: 10;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
            `;
            loadingDiv.textContent = 'Cargando datos...';
            
            container.style.position = 'relative';
            container.appendChild(loadingDiv);
            
            // Remove loading after chart is created
            setTimeout(() => {
                if (loadingDiv.parentNode) {
                    loadingDiv.remove();
                }
            }, 1000);
        }
    });
}

// Initialize loading states
document.addEventListener('DOMContentLoaded', function() {
    showChartLoading();
});

// Add subtle parallax effect to hero section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', throttle(function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            hero.style.transform = `translateY(${rate}px)`;
        }, 16));
    }
}

// Initialize parallax effect
document.addEventListener('DOMContentLoaded', function() {
    initParallaxEffect();
});

// Enhanced error handling for charts
function handleChartError(error) {
    console.error('Error creating chart:', error);
    
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(container => {
        const canvas = container.querySelector('canvas');
        if (canvas && !canvas.chart) {
            const errorDiv = document.createElement('div');
            errorDiv.style.cssText = `
                display: flex;
                align-items: center;
                justify-content: center;
                height: 200px;
                color: #666;
                font-style: italic;
            `;
            errorDiv.textContent = 'Error cargando el gráfico';
            canvas.parentNode.replaceChild(errorDiv, canvas);
        }
    });
}

// Wrap chart initialization in try-catch
document.addEventListener('DOMContentLoaded', function() {
    try {
        // Chart initialization is already handled in initCharts()
    } catch (error) {
        handleChartError(error);
    }
});