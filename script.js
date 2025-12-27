gsap.registerPlugin(ScrollTrigger);

// Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
    gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3 });
});

document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 2, borderColor: 'transparent', backgroundColor: 'rgba(252, 123, 3, 0.2)', duration: 0.3 });
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, borderColor: '#fc7b03', backgroundColor: 'transparent', duration: 0.3 });
    });
});

// Hero Animation
const tl = gsap.timeline();

tl.from('.hero-bg', { scale: 1.2, duration: 2, opacity: 0 })
    .from('.hero h1 .word', { y: 100, opacity: 0, duration: 1, stagger: 0.1, ease: 'power4.out' }, "-=1.5")
    .from('.sub-head', { y: 20, opacity: 0, duration: 1 }, "-=0.5")
    .from('.hero-cta', { y: 20, opacity: 0, duration: 1 }, "-=0.8");

// Scroll Animations
gsap.utils.toArray('.animate-up').forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Header Scrolled State
ScrollTrigger.create({
    start: 'top -80',
    end: 99999,
    toggleClass: { className: 'scrolled', targets: 'header' }
});
