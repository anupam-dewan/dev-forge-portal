// Amazon Nova Forge Developer Portal - JavaScript

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Copy code to clipboard
document.querySelectorAll('.copy-button').forEach(button => {
    button.addEventListener('click', function() {
        const codeBlock = this.closest('.code-example').querySelector('code');
        const text = codeBlock.textContent;

        navigator.clipboard.writeText(text).then(() => {
            this.textContent = '✓';
            setTimeout(() => {
                this.textContent = '📋';
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    });
});

// Highlight active section in TOC on scroll
function highlightTOC() {
    const sections = document.querySelectorAll('.content-section');
    const tocLinks = document.querySelectorAll('.toc a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    tocLinks.forEach(link => {
        link.style.fontWeight = 'normal';
        link.style.color = 'var(--text-primary)';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.fontWeight = '600';
            link.style.color = 'var(--link-color)';
        }
    });
}

window.addEventListener('scroll', highlightTOC);

// Expandable sidebar menu items
document.querySelectorAll('.side-nav .expandable > a').forEach(item => {
    item.addEventListener('click', function(e) {
        const parent = this.parentElement;
        const subMenu = parent.querySelector('.sub-menu');

        if (subMenu) {
            e.preventDefault();
            subMenu.style.display = subMenu.style.display === 'none' ? 'block' : 'none';
            this.style.transform = subMenu.style.display === 'none' ? 'rotate(0deg)' : 'rotate(90deg)';
        }
    });
});

// Search functionality (placeholder)
document.querySelector('.search-box input')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        const searchTerm = this.value;
        console.log('Searching for:', searchTerm);
        // Implement search functionality here
        alert(`Search functionality for "${searchTerm}" will be implemented`);
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('Amazon Nova Forge Developer Portal loaded');
    highlightTOC();
});
