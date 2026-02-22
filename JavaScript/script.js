
document.addEventListener('DOMContentLoaded', function() {
    
    
    const form = document.getElementById('stepForm');
    const stage2 = document.getElementById('stage2');
    const submitBtn = document.getElementById('submitBtn');
    const captchaQuestion = document.getElementById('captchaQuestion');
    const refreshBtn = document.getElementById('refreshCaptcha');
    
    
    let isFirstSubmit = true;
    let currentCaptchaAnswer = '';
    
    
    function generateCaptcha() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
        
        let captchaText = '';
        
        for (let i = 0; i < 5; i++) {
            let randomIndex = Math.floor(Math.random() * chars.length);
            captchaText += chars[randomIndex];
        }
        
        return {
            question: captchaText,
            answer: captchaText
        };
    }
    
    function updateCaptcha() {
        let captcha = generateCaptcha();
        captchaQuestion.textContent = captcha.question;
        currentCaptchaAnswer = captcha.answer;
    }
    

    refreshBtn.addEventListener('click', function() {
        updateCaptcha();
        document.getElementById('captcha').value = '';
        document.getElementById('captcha').focus();     
    });
    

    form.addEventListener('submit', function(e) {
        e.preventDefault();  
        

        let name = document.getElementById('name').value.trim();
        let email = document.getElementById('email').value.trim();
        
        
        if (!name || !email) {
            alert('Please fill in both name and email');
            return;
        }
        
        
        if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
            alert('Please enter a valid email address');
            return;
        }
        
        
        if (isFirstSubmit) {
            stage2.style.display = 'block';
            
            updateCaptcha();
            
            
            submitBtn.textContent = 'Verify & Submit';
            
            
            isFirstSubmit = false;
        } 
        
        else {
            let phone = document.getElementById('phone').value.trim();
            let captchaInput = document.getElementById('captcha').value.trim();
            
            
            if (!phone) {
                alert('Please enter your phone number');
                return;
            }
            
            
            for (let i = 0; i < phone.length; i++) {
                if (phone[i] < '0' || phone[i] > '9') {
                    alert('Phone number must contain only digits');
                    return;
                }
            }
            

            if (phone.length < 10 || phone.length > 15) {
                alert('Phone number must be 10-15 digits');
                return;
            }
            
            
            if (!captchaInput) {
                alert('Please enter the captcha');
                return;
            }
            

            if (captchaInput === currentCaptchaAnswer) {
                alert('✅ Registration Successful!');
                

                form.reset();
                stage2.style.display = 'none';
                submitBtn.textContent = 'Submit';
                isFirstSubmit = true;
                
            } else {
                alert('❌ Invalid captcha! Please try again.');
                
                document.getElementById('captcha').value = '';
                
                updateCaptcha();
                
                document.getElementById('captcha').focus();
            }
        }
    });
    

    form.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
    });
    
    
    document.getElementById('phone').addEventListener('input', function() {
        
        this.value = this.value.replace(/[^0-9]/g, '');
    });
});