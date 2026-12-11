/* --------------------------------------------------
   GENERAL PAGE INTERACTIONS
   -------------------------------------------------- */

const currentYear = document.querySelector("#current-year");
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* Reveal content as it enters the viewport. */
const revealElements = document.querySelectorAll(".reveal");
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (reducedMotionPreference.matches || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });
} else {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
}

/*
   The form does not use a backend service.
   It prepares an email in the visitor's default email application.
*/
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);
        const name = String(formData.get("name")).trim();
        const email = String(formData.get("email")).trim();
        const message = String(formData.get("message")).trim();

        const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
        const body = encodeURIComponent(
            `Hello Fidel,\n\n${message}\n\nName: ${name}\nEmail: ${email}`
        );

        const mailtoLink = `mailto:fidelcastrolok@gmail.com?subject=${subject}&body=${body}`;
        window.location.href = mailtoLink;

        if (formNote) {
            formNote.textContent = "Your email application should open with your message ready to send.";
        }
    });
}
