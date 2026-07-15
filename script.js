let generatedCaptcha = "";

// 1. Random Captcha Generator Function
function generateCaptcha() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Removed confusing chars like I, O, 0, 1
    generatedCaptcha = "";
    for (let i = 0; i < 6; i++) {
        generatedCaptcha += chars[Math.floor(Math.random() * chars.length)];
    }
    
    const captchaTextElem = document.getElementById("captchaText");
    const captchaInputElem = document.getElementById("captchaInput");
    
    if (captchaTextElem) {
        captchaTextElem.innerText = generatedCaptcha;
    }
    if (captchaInputElem) {
        captchaInputElem.value = ""; // Clear old input
    }
}

// Automatically generate captcha when page loads
document.addEventListener("DOMContentLoaded", function() {
    generateCaptcha();
    
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault(); // Stop page reload

            // Reset error messages
            document.getElementById("nameError").innerText = "";
            document.getElementById("phoneError").innerText = "";
            document.getElementById("emailError").innerText = "";
            document.getElementById("successMsg").innerText = "";

            // Get input values
            const name = document.getElementById("name").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const email = document.getElementById("email").value.trim();
            const userInputCaptcha = document.getElementById("captchaInput").value.trim();

            let isValid = true;

            // Name validation
            if (name.length < 3) {
                document.getElementById("nameError").innerText = "❌ Name must be at least 3 characters long.";
                isValid = false;
            }

            // Phone validation (Must be exactly 10 digits)
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phone)) {
                document.getElementById("phoneError").innerText = "❌ Please enter a valid 10-digit phone number.";
                isValid = false;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                document.getElementById("emailError").innerText = "❌ Please enter a valid email address.";
                isValid = false;
            }

            // Captcha validation (Case Sensitive)
            if (userInputCaptcha !== generatedCaptcha) {
                alert("❌ Invalid Captcha! Please try again.");
                generateCaptcha(); // Reload captcha on wrong attempt
                isValid = false;
            }

            // If everything is perfectly valid
            if (isValid) {
                document.getElementById("successMsg").innerText = "🎉 Inquiry Sent Successfully!";
                form.reset(); // Reset form fields
                generateCaptcha(); // Generate new captcha for next time
            }
        });
    }
});