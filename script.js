// Mobile nav toggle
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
if (nav && navToggle){
    navToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Close on link click (mobile)
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        if (nav.classList.contains('open')){
            nav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    }));
}

// Sticky header shadow on scroll
const header = document.getElementById('header');
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking){
        window.requestAnimationFrame(() => {
            if (header){
                const hasShadow = window.scrollY > 6;
                header.style.boxShadow = hasShadow ? '0 6px 20px rgba(0,0,0,.25)' : 'none';
            }
            ticking = false;
        });
        ticking = true;
    }
});

// Smooth scroll for internal links (for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const targetId = link.getAttribute('href');
        const target = targetId ? document.querySelector(targetId) : null;
        if (target){
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Reveal elements on scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window){
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting){
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            }
        })
    }, { threshold: .12 });
    revealEls.forEach(el => io.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('is-visible'));
}

// Simple search (filters tours by title text)
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
if (searchForm && searchInput){
    searchForm.addEventListener('submit', e => {
        e.preventDefault();
        const q = searchInput.value.trim().toLowerCase();
        const cards = document.querySelectorAll('.tour');
        let visible = 0;
        cards.forEach(card => {
            const title = card.querySelector('.tour__title')?.textContent?.toLowerCase() || '';
            const meta = card.querySelector('.tour__meta')?.textContent?.toLowerCase() || '';
            const show = !q || title.includes(q) || meta.includes(q);
            card.style.display = show ? '' : 'none';
            if (show) visible++;
        });
        searchForm.querySelector('button')?.blur();
        if (q && visible === 0){
            alert('No tours match your search. Try another keyword.');
        }
    });
}

// Contact form mock submission
const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
if (contactForm){
    contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const data = new FormData(contactForm);
        const name = String(data.get('name') || '').trim();
        const email = String(data.get('email') || '').trim();
        const dest = String(data.get('destination') || '').trim();
        if (!name || !email || !dest){
            formNote.textContent = 'Please fill in name, email, and destination.';
            formNote.style.color = 'var(--danger)';
            return;
        }
        formNote.textContent = 'Sending your request...';
        formNote.style.color = 'var(--muted)';
        setTimeout(() => {
            formNote.textContent = 'Thanks! Our team will contact you shortly.';
            formNote.style.color = '#7bf59a';
            contactForm.reset();
        }, 900);
    });
}

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl){ yearEl.textContent = String(new Date().getFullYear()); }


