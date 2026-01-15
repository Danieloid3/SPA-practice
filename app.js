const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

const router = () => {
    const hash = window.location.hash || '#cards';
    const sectionId = hash.slice(1);

    sections.forEach((section) => {
        section.classList.remove('active');
    })
    const currentSection = document.getElementById(sectionId);
    if (currentSection) {
        currentSection.classList.add('active');
        updateActiveLink(hash);
    } else {
        window.location.hash('#cards');

    }


};
const updateActiveLink = (hash) => {
    navLinks.forEach((link) => {
        if(link.getAttribute('href') === hash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    })
};

window.addEventListener('hashchange', router);
window.addEventListener('load', router);
