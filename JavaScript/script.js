// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all the elements we need
    const form = document.getElementById('stepForm');
    const stage2 = document.getElementById('stage2');
    const submitBtn = document.getElementById('submitBtn');
    const captchaQuestion = document.getElementById('captchaQuestion');
    const refreshBtn = document.getElementById('refreshCaptcha');
    
    // Track the current state
    let isFirstSubmit = true;
    let currentCaptchaAnswer = '';
    
    // Function to generate random character captcha
    function generateCaptcha() {
        // Characters to use: uppercase + lowercase + numbers
        // Removing confusing characters like O,0,1,l,I etc.
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
        
        let captchaText = '';
        
        // Generate 5 random characters
        for (let i = 0; i < 5; i++) {
            let randomIndex = Math.floor(Math.random() * chars.length);
            captchaText += chars[randomIndex];
        }
        
        return {
            question: captchaText,
            answer: captchaText
        };
    }
    
    // Function to update captcha
    function updateCaptcha() {
        let captcha = generateCaptcha();
        captchaQuestion.textContent = captcha.question;
        currentCaptchaAnswer = captcha.answer;
    }
    
    // Refresh captcha when refresh button is clicked
    refreshBtn.addEventListener('click', function() {
        updateCaptcha();
        document.getElementById('captcha').value = '';  // Clear input
        document.getElementById('captcha').focus();     // Focus on input
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();  // Stop page reload
        
        // Get values from first stage
        let name = document.getElementById('name').value.trim();
        let email = document.getElementById('email').value.trim();
        
        // Check if first stage fields are empty
        if (!name || !email) {
            alert('Please fill in both name and email');
            return;
        }
        
        // Simple email validation
        if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
            alert('Please enter a valid email address');
            return;
        }
        
        // If this is first submit
        if (isFirstSubmit) {
            // Show stage 2
            stage2.style.display = 'block';
            
            // Generate first captcha
            updateCaptcha();
            
            // Change button text
            submitBtn.textContent = 'Verify & Submit';
            
            // Mark that first submit is done
            isFirstSubmit = false;
        } 
        // If this is second submit
        else {
            let phone = document.getElementById('phone').value.trim();
            let captchaInput = document.getElementById('captcha').value.trim();
            
            // Check if phone is empty
            if (!phone) {
                alert('Please enter your phone number');
                return;
            }
            
            // Check if phone contains only numbers
            for (let i = 0; i < phone.length; i++) {
                if (phone[i] < '0' || phone[i] > '9') {
                    alert('Phone number must contain only digits');
                    return;
                }
            }
            
            // Check phone length
            if (phone.length < 10 || phone.length > 15) {
                alert('Phone number must be 10-15 digits');
                return;
            }
            
            // Check if captcha is empty
            if (!captchaInput) {
                alert('Please enter the captcha');
                return;
            }
            
            // Check if captcha is correct (case sensitive)
            if (captchaInput === currentCaptchaAnswer) {
                alert('✅ Registration Successful!');
                
                // Reset everything
                form.reset();
                stage2.style.display = 'none';
                submitBtn.textContent = 'Submit';
                isFirstSubmit = true;
                
            } else {
                alert('❌ Invalid captcha! Please try again.');
                // Clear captcha input
                document.getElementById('captcha').value = '';
                // Generate new captcha
                updateCaptcha();
                // Focus on captcha input
                document.getElementById('captcha').focus();
            }
        }
    });
    
    // Allow Enter key to submit
    form.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
    });
    
    // Add real-time phone validation
    document.getElementById('phone').addEventListener('input', function() {
        // Remove any non-digit characters
        this.value = this.value.replace(/[^0-9]/g, '');
    });
});