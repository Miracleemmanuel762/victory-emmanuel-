document.getElementById("bookingForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const design = document.getElementById("design").value;
    const description = document.getElementById("description").value.trim();
    const deadline = document.getElementById("deadline").value || "Not specified";

    const message = `
*NEW DESIGN BOOKING*

*Client Information*
Name: ${name}
WhatsApp: ${phone}
Email: ${email || "Not provided"}

*Project Information*
Design Category: ${design}
Project Details: ${description}
Preferred Delivery Date: ${deadline}

Sent from Victo_Graphics Portfolio.
    `;

    const whatsappNumber = "2348169010904";

    const whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});