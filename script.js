// Mobile Menu Toggle
const menuBtn = document.querySelector('.menu-btn');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');

menuBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
    menuBtn.classList.toggle('active');

    // Change icon from bars to times
    const icon = menuBtn.querySelector('i');
    if (navList.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Smooth Scroll for Navigation and Active State
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });

    // Header shadow on scroll
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const fadeElements = document.querySelectorAll('.project-card, .skill-card, .about-content, .contact-wrapper, .resume-item');

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Background Animation (Particle Network)
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 100;
const connectionDistance = 150;
const particleSpeed = 0.5;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * particleSpeed;
        this.vy = (Math.random() - 0.5) * particleSpeed;
        this.size = Math.random() * 2 + 1;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    }

    draw() {
        ctx.fillStyle = 'rgba(0, 229, 255, 0.5)'; // Cyan with opacity
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas (transparent background handled by CSS)

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {
                ctx.strokeStyle = `rgba(0, 229, 255, ${1 - distance / connectionDistance})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Contact Form Validation & Submission Handler
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    const btnSpinner = submitBtn ? submitBtn.querySelector('.btn-spinner') : null;
    const formStatus = document.getElementById('form-status');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function clearErrors() {
        [nameInput, emailInput, messageInput].forEach(input => {
            if (input && input.parentElement) {
                input.parentElement.classList.remove('invalid');
            }
        });
        if (nameError) nameError.style.display = 'none';
        if (emailError) emailError.style.display = 'none';
        if (messageError) messageError.style.display = 'none';
        if (formStatus) {
            formStatus.className = 'form-status';
            formStatus.style.display = 'none';
            formStatus.textContent = '';
        }
    }

    // Clear error style as user types
    [nameInput, emailInput, messageInput].forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                if (input.parentElement) input.parentElement.classList.remove('invalid');
                const errSpan = document.getElementById(`${input.id}-error`);
                if (errSpan) errSpan.style.display = 'none';
            });
        }
    });

    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        clearErrors();

        let isValid = true;

        // 1. Name validation
        const nameVal = nameInput ? nameInput.value.trim() : '';
        if (!nameVal) {
            if (nameInput) nameInput.parentElement.classList.add('invalid');
            if (nameError) {
                nameError.textContent = 'Name is required.';
                nameError.style.display = 'block';
            }
            isValid = false;
        }

        // 2. Email validation
        const emailVal = emailInput ? emailInput.value.trim() : '';
        if (!emailVal) {
            if (emailInput) emailInput.parentElement.classList.add('invalid');
            if (emailError) {
                emailError.textContent = 'Email is required.';
                emailError.style.display = 'block';
            }
            isValid = false;
        } else if (!validateEmail(emailVal)) {
            if (emailInput) emailInput.parentElement.classList.add('invalid');
            if (emailError) {
                emailError.textContent = 'Please enter a valid email address.';
                emailError.style.display = 'block';
            }
            isValid = false;
        }

        // 3. Message validation
        const messageVal = messageInput ? messageInput.value.trim() : '';
        if (!messageVal) {
            if (messageInput) messageInput.parentElement.classList.add('invalid');
            if (messageError) {
                messageError.textContent = 'Message is required.';
                messageError.style.display = 'block';
            }
            isValid = false;
        }

        if (!isValid) return;

        // Show loading state
        if (submitBtn) submitBtn.disabled = true;
        if (btnText) btnText.style.display = 'none';
        if (btnSpinner) btnSpinner.style.display = 'inline-flex';

        // Add formatted Date & Time of submission
        const now = new Date();
        const formattedTimestamp = now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        const formData = new FormData(contactForm);
        formData.append('submission_time', formattedTimestamp);

        const accessKey = contactForm.querySelector('input[name="access_key"]')?.value;

        try {
            let response, result;

            if (accessKey && accessKey !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
                const formData = new FormData(contactForm);
                formData.append('submission_time', formattedTimestamp);
                response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    body: formData
                });
                result = await response.json();
            } else {
                // Direct submission to FormSubmit.co targeting balakrishnan206k@gmail.com
                const payload = {
                    name: nameVal,
                    email: emailVal,
                    message: messageVal,
                    submission_time: formattedTimestamp,
                    _subject: `New Portfolio Message from ${nameVal}`,
                    _captcha: 'false',
                    _template: 'table'
                };

                response = await fetch('https://formsubmit.co/ajax/balakrishnan206k@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                result = await response.json();
            }

            const isSuccess = response.ok && (
                result.success === true || 
                result.success === 'true' || 
                (result.message && (result.message.toLowerCase().includes('submitted') || result.message.toLowerCase().includes('activation') || result.message.toLowerCase().includes('activate')))
            );

            if (isSuccess) {
                if (formStatus) {
                    formStatus.className = 'form-status success';
                    if (result.message && result.message.toLowerCase().includes('activation')) {
                        formStatus.innerHTML = '<strong>Activation Email Sent!</strong><br>An activation link has been sent to <strong>balakrishnan206k@gmail.com</strong>.<br><small style="opacity:0.9;">Please check your Gmail inbox and click "Activate Form" once. After activating, all visitor messages will go straight to your inbox!</small>';
                    } else {
                        formStatus.innerHTML = '<strong>Message Sent Successfully!</strong><br>Your message has been delivered to <strong>balakrishnan206k@gmail.com</strong>.';
                    }
                    formStatus.style.display = 'block';
                }
                contactForm.reset();
            } else {
                throw new Error(result.message || 'Form submission failed. Please try again.');
            }
        } catch (err) {
            if (formStatus) {
                formStatus.className = 'form-status error';
                formStatus.textContent = err.message || 'Failed to send message. Please check your network connection and try again.';
                formStatus.style.display = 'block';
            }
        } finally {
            // Restore button state
            if (submitBtn) submitBtn.disabled = false;
            if (btnText) btnText.style.display = 'inline';
            if (btnSpinner) btnSpinner.style.display = 'none';
        }
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
} else {
    initContactForm();
}


