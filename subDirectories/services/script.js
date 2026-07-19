document.addEventListener('DOMContentLoaded', function() {
    // Hero Section scroll indicator
    const heroSection = document.querySelector('.hero-section');
    const scrollIndicator = document.createElement('div');
    scrollIndicator.innerHTML = '<i class="fas fa-chevron-down"></i>';
    scrollIndicator.style.position = 'absolute';
    scrollIndicator.style.bottom = '30px';
    scrollIndicator.style.left = '50%';
    scrollIndicator.style.transform = 'translateX(-50%)';
    scrollIndicator.style.color = 'white';
    scrollIndicator.style.fontSize = '1.5rem';
    scrollIndicator.style.animation = 'bounce 2s infinite';
    scrollIndicator.style.cursor = 'pointer';
    scrollIndicator.style.zIndex = '5';
    heroSection.appendChild(scrollIndicator);

    // Smooth scroll for the scroll indicator and CTA button
    const scrollToServices = function(e) {
        e.preventDefault();
        const servicesSection = document.getElementById('services');
        servicesSection.scrollIntoView({ behavior: 'smooth' });
    };

    scrollIndicator.addEventListener('click', scrollToServices);

    const ctaButton = document.querySelector('.hero-section-cta');
    ctaButton.addEventListener('click', scrollToServices);

    // Animate sections on scroll
    const serviceSections = document.querySelectorAll('.service-section');

    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.75 &&
            rect.bottom >= 0
        );
    }

    // Function to handle scroll animation
    function handleScroll() {
        serviceSections.forEach(section => {
            if (isInViewport(section)) {
                section.classList.add('visible');
            }
        });
    }

    // Initial check on page load
    handleScroll();

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Handle service CTA buttons
    const serviceCTAs = document.querySelectorAll('.service-cta');
    serviceCTAs.forEach(cta => {
        cta.addEventListener('click', function(e) {
            e.preventDefault();
            window.open("/contact", '_blank');
        });
    });

    // Add decorative elements to all service sections
    serviceSections.forEach((section, index) => {
        if (index > 1) { // Skip first two which already have decorations
            const circle = document.createElement('div');
            circle.className = 'service-decorative-element service-decorative-circle';
            circle.style.top = index % 2 === 0 ? '50px' : '-80px';
            circle.style.left = index % 2 === 0 ? '-100px' : 'auto';
            circle.style.right = index % 2 === 0 ? 'auto' : '100px';

            const dots = document.createElement('div');
            dots.className = 'service-decorative-element service-decorative-dots';
            dots.style.bottom = index % 2 === 0 ? '50px' : '-50px';
            dots.style.right = index % 2 === 0 ? '-50px' : 'auto';
            dots.style.left = index % 2 === 0 ? 'auto' : '150px';

            section.appendChild(circle);
            section.appendChild(dots);
        }
    });
});