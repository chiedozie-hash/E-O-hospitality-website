/* =====================================
   E&O HOSPITALITY COMPANY
   Main Website JavaScript
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. SMOOTH NAVIGATION

    const navigationLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });


    // 2. BOOKING FORM VALIDATION

    const bookingForm = document.getElementById("booking-form");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            alert(
                "Thank you for choosing E&O Hospitality Company. " +
                "Our online booking system is being prepared. " +
                "Please contact us through WhatsApp to confirm your request."
            );

        });

    }


    // 3. WHATSAPP CONTACT

    const whatsappNumber = "2349124165959";

    function openWhatsApp(message) {

        const whatsappLink =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);

        window.open(whatsappLink, "_blank");

    }


    // 4. PREVENT PAST DATES IN BOOKING FORM

    const preferredDate = document.getElementById(
        "preferred-date"
    );

    if (preferredDate) {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            today.getDate()
        ).padStart(2, "0");

        preferredDate.min = `${year}-${month}-${day}`;

    }


    // 5. FOOTER YEAR

    const copyright = document.querySelector(".copyright");

    if (copyright) {

        const currentYear = new Date().getFullYear();

        copyright.innerHTML =
            `&copy; ${currentYear} E&O Hospitality Company. All rights reserved.`;

    }

});

