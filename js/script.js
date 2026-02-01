// Minimal JavaScript for smooth interactions

document.addEventListener('DOMContentLoaded', () => {
    // Add smooth scroll animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add fun random rotation to skill blocks on load
    const skillBlocks = document.querySelectorAll('.skill__block');
    skillBlocks.forEach(block => {
        const randomRotation = (Math.random() - 0.5) * 4; // -2 to 2 degrees
        block.style.transform = `rotate(${randomRotation}deg)`;
    });

    // Log a fun message to the console
    console.log('%c👋 Hey there!', 'font-size: 2rem; font-weight: bold; color: #FFE500;');
    console.log('%cLike what you see? Let\'s build something together!', 'font-size: 1.2rem; color: #00FF00;');
});
