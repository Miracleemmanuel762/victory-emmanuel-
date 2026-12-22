const brandForm = document.getElementById("brandForm");

if (brandForm) {

    brandForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("brandName").value.trim();
        const type = document.getElementById("brandType").value.trim();
        const description = document.getElementById("brandDescription").value.trim();
        const audience = document.getElementById("brandAudience").value.trim();
        const style = document.getElementById("brandStyle").value;
        const requirements = document.getElementById("brandRequirements").value.trim();

        const message = `
*NEW BRAND IDENTITY ENQUIRY*

*Brand Information*

Brand Name: ${name}
Business Type: ${type}
Brand Description: ${description}

*Brand Preferences*

Target Audience: ${audience || "Not specified"}
Preferred Style: ${style}

*Project Requirements*
${requirements}

I am interested in discussing a Brand Identity Design project with Victo_Graphics.

Sent from Victo_Graphics Portfolio.
        `;

        const whatsappNumber = "2348169010904";

        const whatsappURL = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

    });

}