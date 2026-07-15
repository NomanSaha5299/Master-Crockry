document.addEventListener("DOMContentLoaded", () => {
    // --- 1. SELECTIONS USING EXACT INPUT TYPES ---
    // Sabse pehla text input 'Name' hoga aur tel/number input 'Phone' hoga
    const nameInput = document.querySelector('input[type="text"]'); 
    const phoneInput = document.querySelector('input[type="tel"]') || document.querySelector('input[type="number"]') || document.querySelectorAll('form input')[1];
    
    const captchaText = document.querySelector(".captcha-code") || document.getElementById("captcha-code") || document.querySelector('form div span');
    const refreshBtn = document.querySelector(".refresh-btn") || document.getElementById("refresh-btn") || document.querySelector('form button, form a');
    const captchaInput = document.querySelector(".captcha-input") || document.querySelector('input[placeholder*="Captcha"]');
    
    const form = document.querySelector("form");

    // --- 2. REAL-TIME INPUT RESTRICTIONS ---

    // Name Field: Numbers aur special characters ko type hi nahi karne dega
    if (nameInput) {
        nameInput.addEventListener("input", (e) => {
            // Sirf a-z, A-Z aur spaces allowed hain
            let validText = e.target.value.replace(/[^a-zA-Z\s]/g, "");
            if (e.target.value !== validText) {
                e.target.value = validText;
            }
        });
    }

    // Phone Field: 10 digit limit + strictly numbers only
    if (phoneInput) {
        // HTML level par hi limit laga dete hain taaki phone browsers par aage type na ho
        phoneInput.setAttribute("maxlength", "10");
        phoneInput.setAttribute("inputmode", "numeric"); // Mobile keyboard par sirf numbers dikhayega

        phoneInput.addEventListener("input", (e) => {
            // Sirf numbers rakhega baki sab urra dega
            let digits = e.target.value.replace(/\D/g, "");
            
            // Agar 10 se bada ho jaye toh strict cut laga dega
            if (digits.length > 10) {
                digits = digits.slice(0, 10);
            }
            
            e.target.value = digits;
        });
    }

    // --- 3. CAPTCHA DYNAMIC FUNCTION ---
    function generateCaptcha() {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        let result = "";
        for (let i = 0; i < 6; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    if (refreshBtn && captchaText) {
        refreshBtn.addEventListener("click", (e) => {
            e.preventDefault();
            captchaText.textContent = generateCaptcha();
            if (captchaInput) captchaInput.value = "";
        });
    }

    // --- 4. FINAL FORM CHECK ON SUBMIT ---
    if (form) {
        form.addEventListener("submit", (e) => {
            // Phone validation check (10 numbers hone hi chahiye)
            if (phoneInput && phoneInput.value.length !== 10) {
                e.preventDefault(); // Stop form submission
                alert("❌ Please enter a valid 10-digit mobile number!");
                return;
            }

            // Captcha verification check
            const enteredCaptcha = captchaInput ? captchaInput.value.trim() : "";
            const actualCaptcha = captchaText ? captchaText.textContent.trim() : "";

            if (enteredCaptcha.toLowerCase() !== actualCaptcha.toLowerCase()) {
                e.preventDefault(); // Stop form submission
                alert("❌ Incorrect Captcha Code. Please try again!");
                return;
            }
            
            alert("🎉 Inquiry Sent Successfully!");
        });
    }
});