
/* =====================================
   E&O HOSPITALITY COMPANY
   Main Website JavaScript
===================================== */

// 1. SUPABASE CONNECTION

const SUPABASE_URL = "https://wsnbsrumumccgqrvclmz.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_PA-JNyua2A75vet9NyB5Nw_lcMVxm0x";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);


document.addEventListener("DOMContentLoaded", function () {

    // 2. SMOOTH NAVIGATION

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


    // 3. BOOKING FORM AND SUPABASE DATABASE

    const bookingForm = document.getElementById("booking-form");

    if (bookingForm) {

        bookingForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            const submitButton = bookingForm.querySelector(
                'button[type="submit"]'
            );

            const originalButtonText = submitButton.textContent;

            submitButton.disabled = true;
            submitButton.textContent = "Submitting...";

            const formData = new FormData(bookingForm);

            const bookingData = {
                full_name: formData.get("full_name").trim(),
                email: formData.get("email").trim(),
                phone: formData.get("phone").trim(),
                service: formData.get("service"),
                property_type: formData.get("property_type"),
                apartment_size: formData.get("apartment_size").trim() || null,
                service_location: formData.get("service_location"),
                preferred_date: formData.get("preferred_date"),
                property_address: formData.get("property_address").trim(),
                additional_instructions:
                    formData.get("additional_instructions").trim() || null
            };

            try {

                const { error } = await supabaseClient
                    .from("bookings")
                    .insert([bookingData]);

                if (error) {
                    throw error;
                }

                alert(
                    "Thank you for choosing E&O Hospitality Company!\n\n" +
                    "Your booking request has been submitted successfully. " +
                    "Our team will review your request and contact you."
                );

                bookingForm.reset();

            } catch (error) {

                console.error("Booking submission error:", error);

                alert(
                    "Sorry, we could not submit your booking right now. " +
                    "Please try again or contact us through WhatsApp."
                );

            } finally {

                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;

            }

        });

    }


    // 4. WHATSAPP CONTACT

    const whatsappNumber = "2349124165959";

    function openWhatsApp(message) {

        const whatsappLink =
            "https://wa.me/" +
            whatsappNumber +
            "?text=" +
            encodeURIComponent(message);

        window.open(whatsappLink, "_blank");

    }


    // 5. PREVENT PAST DATES IN BOOKING FORM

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


    // 6. FOOTER YEAR

    const copyright = document.querySelector(".copyright");

    if (copyright) {

        const currentYear = new Date().getFullYear();

        copyright.innerHTML =
            `&copy; ${currentYear} E&O Hospitality Company. All rights reserved.`;

    }

});
