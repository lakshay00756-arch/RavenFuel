document.addEventListener('mousemove', (e) => {
    const orb = document.querySelector('.glow-orb');
    const heading = document.getElementById('main-heading');
    
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;

    // Smooth movement for the background glow
    orb.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
    
    // Subtle tilt effect for the heading
    heading.style.transform = `perspective(1000px) rotateX(${y * -10}deg) rotateY(${x * 10}deg)`;
});

// Click effect
document.body.addEventListener('click', () => {
    const heading = document.getElementById('main-heading');
    heading.style.transition = 'transform 0.1s ease';
    heading.style.transform += ' scale(0.95)';
    
    setTimeout(() => {
        heading.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        heading.style.transform = heading.style.transform.replace(' scale(0.95)', '');
    }, 100);
});
