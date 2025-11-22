function showMessage() {
    alert("081326532993");
}

const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
    for (let el of revealElements) {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    }
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
