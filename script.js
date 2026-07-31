/* ==========================================================================
   PRODUCTION JS - EMAILJS INTEGRATION, MODAL PLAYERS & INTERACTIVES
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. MOBILE NAVIGATION TOGGLE
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // 2. PORTFOLIO CATEGORY FILTERING
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. SERVERLESS CONTACT FORM SUBMISSION (EMAILJS)
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('form-submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            // Indicate processing state
            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending Request...';
            formStatus.className = 'form-status';
            formStatus.style.display = 'none';

            /* 
               EMAILJS SERVICE CONFIGURATION PLACEHOLDERS
               Replace the placeholders below with actual identifiers from EmailJS:
               - Service ID: e.g., "service_gmail"
               - Template ID: e.g., "template_quote_req"
            */
            const SERVICE_ID = "YOUR_SERVICE_ID";
            const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

            emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
                .then(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerText = 'Submit Enquiry';
                    formStatus.className = 'form-status success';
                    formStatus.innerText = 'Thank you! Your custom quotation request has been sent successfully. We will contact you shortly.';
                    contactForm.reset();
                }, (error) => {
                    submitBtn.disabled = false;
                    submitBtn.innerText = 'Submit Enquiry';
                    formStatus.className = 'form-status error';
                    formStatus.innerText = 'Submission failed. Please try again or reach us directly via WhatsApp/Phone.';
                    console.error('EmailJS Error:', error);
                });
        });
    }

    // 4. VIDEO POPUP MODAL HANDLER
    const videoModal = document.getElementById('video-modal');
    const modalContainer = document.getElementById('modal-video-container');
    const modalClose = document.querySelector('.modal-close');
    const playButtons = document.querySelectorAll('.play-btn');

    playButtons.forEach(button => {
        button.addEventListener('click', () => {
            const videoType = button.getAttribute('data-video-type');
            const videoSrc = button.getAttribute('data-video-src');

            modalContainer.innerHTML = ''; // Clear existing content

            if (videoType === 'youtube') {
                modalContainer.innerHTML = `<iframe src="${videoSrc}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
            } else if (videoType === 'selfhosted') {
                modalContainer.innerHTML = `<video controls autoplay><source src="${videoSrc}" type="video/mp4">Your browser does not support video.</video>`;
            }

            videoModal.style.display = 'block';
        });
    });

    function closeModal() {
        if (videoModal) {
            videoModal.style.display = 'none';
            modalContainer.innerHTML = '';
        }
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeModal();
        }
    });
});