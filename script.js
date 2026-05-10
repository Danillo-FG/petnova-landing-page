/* ============================================================
   PetNova — script.js
   Interatividade: navbar scroll, menu mobile, smooth scroll,
   animações de entrada, contadores e validação de formulário.
   ============================================================ */

'use strict';

/* ===== 1. NAVBAR — efeito ao rolar ===== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


/* ===== 2. MENU MOBILE ===== */
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');

function closeMenu() {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    const [s1, , s3] = menuToggle.querySelectorAll('span');
    [s1, menuToggle.querySelectorAll('span')[1], s3].forEach(s => s.removeAttribute('style'));
    // reset styles manualmente
    menuToggle.querySelectorAll('span').forEach(s => s.removeAttribute('style'));
}

menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));

    const spans = menuToggle.querySelectorAll('span');
    if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans.forEach(s => s.removeAttribute('style'));
    }
});

// Fecha o menu ao clicar em qualquer link
navLinks.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', closeMenu)
);

// Fecha ao clicar fora (overlay)
document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !menuToggle.contains(e.target)) {
        closeMenu();
    }
});


/* ===== 3. SMOOTH SCROLL para âncoras ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const selector = this.getAttribute('href');
        if (selector === '#') return;
        const target = document.querySelector(selector);
        if (!target) return;
        e.preventDefault();
        const offset = navbar.offsetHeight + 8;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    });
});


/* ===== 4. ANIMAÇÕES DE ENTRADA (Intersection Observer) ===== */
const fadeEls = document.querySelectorAll('.fade-in');

if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Atraso escalonado para elementos do mesmo grupo
                setTimeout(() => entry.target.classList.add('visible'), i * 80);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    fadeEls.forEach(el => fadeObserver.observe(el));
} else {
    // Fallback para browsers antigos
    fadeEls.forEach(el => el.classList.add('visible'));
}


/* ===== 5. CONTADORES ANIMADOS ===== */
function animateCounter(el) {
    const rawTarget = el.dataset.target;
    const isFloat   = rawTarget.includes('.');
    const target    = parseFloat(rawTarget);
    const duration  = 1800;  // ms
    const fps       = 60;
    const steps     = Math.round((duration / 1000) * fps);
    let   step      = 0;

    const timer = setInterval(() => {
        step++;
        const progress = step / steps;
        // Easing: ease-out quadrático
        const eased  = 1 - (1 - progress) * (1 - progress);
        const current = target * eased;

        if (isFloat) {
            el.textContent = current.toFixed(1);
        } else if (target >= 1000) {
            el.textContent = Math.floor(current).toLocaleString('pt-BR') + '+';
        } else {
            el.textContent = Math.floor(current) + '+';
        }

        if (step >= steps) {
            clearInterval(timer);
            // Garante exibição exata do valor final
            el.textContent = isFloat
                ? target.toFixed(1)
                : target >= 1000
                    ? target.toLocaleString('pt-BR') + '+'
                    : target + '+';
        }
    }, 1000 / fps);
}

const statNumbers = document.querySelectorAll('.stat-number');

if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
}


/* ===== 6. VALIDAÇÃO DO FORMULÁRIO ===== */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

// Utilitários de erro
function showError(fieldId, errorId, msg) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    field.classList.add('error');
    field.setAttribute('aria-invalid', 'true');
    error.textContent = msg;
}

function clearError(fieldId, errorId) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(errorId);
    field.classList.remove('error');
    field.removeAttribute('aria-invalid');
    if (error) error.textContent = '';
}

// Regex de e-mail (RFC 5322 simplificado)
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Validação em tempo real (limpa erro ao corrigir)
document.getElementById('name').addEventListener('input', function () {
    if (this.value.trim().length >= 2) clearError('name', 'nameError');
});
document.getElementById('email').addEventListener('input', function () {
    if (emailRegex.test(this.value.trim())) clearError('email', 'emailError');
});
document.getElementById('service').addEventListener('change', function () {
    if (this.value) clearError('service', 'serviceError');
});

// Submit
form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Esconde mensagem de sucesso anterior
    formSuccess.hidden = true;

    let valid = true;

    // --- Nome ---
    const name = document.getElementById('name').value.trim();
    clearError('name', 'nameError');
    if (!name) {
        showError('name', 'nameError', 'Por favor, informe seu nome.');
        valid = false;
    } else if (name.length < 2) {
        showError('name', 'nameError', 'O nome deve ter pelo menos 2 caracteres.');
        valid = false;
    }

    // --- E-mail ---
    const email = document.getElementById('email').value.trim();
    clearError('email', 'emailError');
    if (!email) {
        showError('email', 'emailError', 'Por favor, informe seu e-mail.');
        valid = false;
    } else if (!emailRegex.test(email)) {
        showError('email', 'emailError', 'Informe um e-mail válido (ex: nome@dominio.com).');
        valid = false;
    }

    // --- Serviço ---
    const service = document.getElementById('service').value;
    clearError('service', 'serviceError');
    if (!service) {
        showError('service', 'serviceError', 'Por favor, selecione um serviço.');
        valid = false;
    }

    if (!valid) {
        // Foca o primeiro campo com erro
        const firstError = form.querySelector('[aria-invalid="true"]');
        if (firstError) firstError.focus();
        return;
    }

    // --- Envio simulado (front-end) ---
    const submitBtn  = form.querySelector('button[type="submit"]');
    const btnText    = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    submitBtn.disabled    = true;
    btnText.hidden        = true;
    btnLoading.hidden     = false;

    // Simula latência de rede (1.5 s)
    setTimeout(() => {
        form.reset();
        formSuccess.hidden    = false;
        submitBtn.disabled    = false;
        btnText.hidden        = false;
        btnLoading.hidden     = true;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        // Oculta a mensagem de sucesso após 6 s
        setTimeout(() => { formSuccess.hidden = true; }, 6000);
    }, 1500);
});
