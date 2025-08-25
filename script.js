// Menu mobile toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0, 69, 98, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.background = 'rgba(0, 69, 98, 0.75)';
        header.style.boxShadow = 'none';
    }
});

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* Animação dos números ao entrar na viewport */
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const numberObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numberElement = entry.target.querySelector('h3');
            const finalNumber = numberElement.textContent;
            animateNumber(numberElement, finalNumber);
            numberObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.number-item').forEach(item => {
    numberObserver.observe(item);
});

function animateNumber(element, finalValue) {
    const isPercentage = finalValue.includes('%');
    const isBillion = finalValue.includes('bi');
    const isMillion = finalValue.includes('mi');
    const isPlus = finalValue.includes('+');
    
    // Extrair o número e preservar o sufixo
    let finalNum;
    let suffix = '';
    
    if (isBillion) {
        finalNum = parseFloat(finalValue.replace(' bi', ''));
        suffix = ' bi';
    } else if (isMillion) {
        finalNum = parseFloat(finalValue.replace(' mi', ''));
        suffix = ' mi';
    } else if (isPlus) {
        finalNum = parseInt(finalValue.replace('+', ''));
        suffix = '+';
    } else {
        finalNum = parseInt(finalValue);
        suffix = '';
    }
    
    let currentNum = 0;
    const increment = finalNum / 50;
    const timer = setInterval(() => {
        currentNum += increment;
        if (currentNum >= finalNum) {
            currentNum = finalNum;
            clearInterval(timer);
        }
        
        if (isBillion) {
            element.textContent = currentNum.toFixed(1) + suffix;
        } else if (isMillion) {
            element.textContent = Math.floor(currentNum) + suffix;
        } else if (isPlus) {
            element.textContent = suffix + Math.floor(currentNum);
        } else {
            element.textContent = Math.floor(currentNum);
        }
    }, 30);
}

// Animação das seções ao entrar na viewport com fade-in
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

// Aplicar animação inicial às seções
document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in');
    sectionObserver.observe(section);
});

// Animação para elementos dentro das seções
const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('element-visible');
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

// Aplicar animação aos elementos
const animatedElements = document.querySelectorAll('.service-card, .number-item, .feature, .contact-form');
animatedElements.forEach((element, index) => {
    element.classList.add('animated-element');
    element.style.transitionDelay = `${index * 0.1}s`;
    elementObserver.observe(element);
});

// Validação do formulário de contato
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validação básica
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();
        
        if (!nome || !email || !mensagem) {
            showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Por favor, insira um e-mail válido.', 'error');
            return;
        }
        
        // Simular envio
        showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        contactForm.reset();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Remover notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Criar nova notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    `;
    
    if (type === 'success') {
        notification.style.background = '#10b981';
    } else {
        notification.style.background = '#ef4444';
    }
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 5000);
}

// Cookie notice
function showCookieNotice() {
    const cookieNotice = document.getElementById('cookieNotice');
    if (cookieNotice && !localStorage.getItem('cookiesAccepted')) {
        setTimeout(() => {
            cookieNotice.classList.add('show');
        }, 2000);
    }
}

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    const cookieNotice = document.getElementById('cookieNotice');
    if (cookieNotice) {
        cookieNotice.classList.remove('show');
    }
}

// Back to top functionality
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
    backToTop.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Mostrar/ocultar botão baseado no scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
}

// Parallax effect para o hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Lazy loading para imagens (se houver)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Inicializar funcionalidades
document.addEventListener('DOMContentLoaded', function() {
    showCookieNotice();
    
    // Adicionar classe 'loaded' ao body para animações CSS
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// Preloader (opcional)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});
