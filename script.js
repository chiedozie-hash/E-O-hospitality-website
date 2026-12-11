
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

                const feedback = document.getElementById("booking-message");
                if (feedback) feedback.textContent = "Thank you. Your booking request has been submitted successfully. Our team will contact you.";
                bookingForm.reset();

            } catch (error) {

                console.error("Booking submission error:", error);

                const feedback = document.getElementById("booking-message");
                if (feedback) { feedback.textContent = "Sorry, we could not submit your booking. Please try again or contact us through WhatsApp."; feedback.classList.add("error"); }

            } finally {

                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;

            }

        });

    }



    // CUSTOMER COMPLAINTS
    const complaintForm = document.getElementById("complaint-form");
    if (complaintForm) complaintForm.addEventListener("submit", async function(event) {
        event.preventDefault();
        if (!complaintForm.reportValidity()) return;
        const button=complaintForm.querySelector('button[type="submit"]');
        const feedback=document.getElementById("complaint-message");
        button.disabled=true; button.textContent="Submitting...";
        const d=new FormData(complaintForm);
        const row={full_name:d.get("full_name").trim(),email:d.get("email").trim(),phone:d.get("phone").trim(),booking_id:null,subject:d.get("subject").trim(),description:d.get("description").trim()};
        try { const {error}=await supabaseClient.from("complaints").insert([row]); if(error) throw error; feedback.textContent="Your complaint has been received. Our team will review it and contact you."; feedback.classList.remove("error"); complaintForm.reset(); }
        catch(error){console.error("Complaint submission error:",error);feedback.textContent="We could not submit your complaint. Please try again.";feedback.classList.add("error");}
        finally{button.disabled=false;button.textContent="Submit Complaint";}
    });

    // GENERAL CONTACT MESSAGES
    const contactForm=document.getElementById("contact-form");
    if(contactForm) contactForm.addEventListener("submit",async function(event){
        event.preventDefault(); if(!contactForm.reportValidity()) return;
        const button=contactForm.querySelector('button[type="submit"]'); const feedback=document.getElementById("contact-feedback");
        button.disabled=true;button.textContent="Sending...";const d=new FormData(contactForm);
        const row={full_name:d.get("full_name").trim(),email:d.get("email").trim(),phone:d.get("phone").trim()||null,subject:d.get("subject").trim(),message:d.get("message").trim()};
        try{const {error}=await supabaseClient.from("contact_messages").insert([row]);if(error)throw error;feedback.textContent="Your message has been sent successfully. Thank you.";feedback.classList.remove("error");contactForm.reset();}
        catch(error){console.error("Contact message error:",error);feedback.textContent="We could not send your message. Please try again.";feedback.classList.add("error");}
        finally{button.disabled=false;button.textContent="Send Message";}
    });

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


    // COLLAPSIBLE THREE-LINE NAVIGATION
    const menuToggle = document.getElementById("menu-toggle");
    const mainMenu = document.getElementById("main-menu");
    if (menuToggle && mainMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
            menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
            mainMenu.classList.toggle("menu-open", !isOpen);
        });
        mainMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainMenu.classList.remove("menu-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });
        });
        document.addEventListener("click", function (event) {
            if (!mainMenu.contains(event.target) && !menuToggle.contains(event.target)) {
                mainMenu.classList.remove("menu-open");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            }
        });
    }

});
