document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('stress-form');
    const nameInput = document.getElementById('name-input');
    const emailInput = document.getElementById('email-input');
    const otherGroup = document.getElementById('other-group');
    const otherInput = document.getElementById('other-stress');
    const responseOtherGroup = document.getElementById('response-other-group');
    const otherResponseInput = document.getElementById('other-response');
    const toneOtherGroup = document.getElementById('tone-other-group');
    const otherToneInput = document.getElementById('other-tone');
    const resultDiv = document.getElementById('result');
    const submitBtn = document.querySelector('.submit-btn');

    // Mapping for response preference values to display text
    const responseDisplayText = {
        'gently_ask': 'gently ask if I\'m okay',
        'wait_till_bring_up': 'wait till I bring it up',
        'offer_suggestions': 'offer calming ideas or suggestions',
        'reflect_supportive': 'reflect what they\'re noticing in a supportive way',
        'other': 'other'
    };

    // Mapping for tone preference values to display text
    const toneDisplayText = {
        'calm_reassuring': 'calm and reassuring',
        'friendly_cheerful': 'friendly and cheerful',
        'professional_direct': 'professional and direct',
        'supportive_warm': 'supportive and warm',
        'other': 'other'
    };

    // Mapping for emotional comfort values to display text
    const comfortDisplayText = {
        '0': '0 - Not comfortable at all',
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
        '5': '5 - Very comfortable'
    };

    // Show/hide "other" input field for stress cause
    document.querySelectorAll('input[name="stress-cause"]').forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'other') {
                otherGroup.style.display = 'block';
                otherInput.required = true;
            } else {
                otherGroup.style.display = 'none';
                otherInput.required = false;
                otherInput.value = '';
            }
        });
    });

    // Show/hide "other" input field for response preference
    document.querySelectorAll('input[name="response-preference"]').forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'other') {
                responseOtherGroup.style.display = 'block';
                otherResponseInput.required = true;
            } else {
                responseOtherGroup.style.display = 'none';
                otherResponseInput.required = false;
                otherResponseInput.value = '';
            }
        });
    });

    // Show/hide "other" input field for tone preference
    document.querySelectorAll('input[name="tone-preference"]').forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'other') {
                toneOtherGroup.style.display = 'block';
                otherToneInput.required = true;
            } else {
                toneOtherGroup.style.display = 'none';
                otherToneInput.required = false;
                otherToneInput.value = '';
            }
        });
    });

    // Form submission handler
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const selectedStress = document.querySelector('input[name="stress-cause"]:checked');
        const otherStress = otherInput.value.trim();
        const selectedResponse = document.querySelector('input[name="response-preference"]:checked');
        const otherResponse = otherResponseInput.value.trim();
        const selectedTone = document.querySelector('input[name="tone-preference"]:checked');
        const otherTone = otherToneInput.value.trim();
        const selectedComfort = document.querySelector('input[name="emotional-comfort"]:checked');
        
        // Validate form
        if (!name) {
            showResult('Please enter your name.', 'error');
            return;
        }
        
        if (!email) {
            showResult('Please enter your email address.', 'error');
            return;
        }
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showResult('Please enter a valid email address.', 'error');
            return;
        }
        
        if (!selectedStress) {
            showResult('Please select a stress cause.', 'error');
            return;
        }
        
        if (selectedStress.value === 'other' && !otherStress) {
            showResult('Please specify your stress cause.', 'error');
            return;
        }
        
        if (!selectedResponse) {
            showResult('Please select how others should respond to stress signs.', 'error');
            return;
        }
        
        if (selectedResponse.value === 'other' && !otherResponse) {
            showResult('Please specify how others should respond.', 'error');
            return;
        }
        
        if (!selectedTone) {
            showResult('Please select your preferred comforting tone.', 'error');
            return;
        }
        
        if (selectedTone.value === 'other' && !otherTone) {
            showResult('Please specify your preferred tone.', 'error');
            return;
        }
        
        if (!selectedComfort) {
            showResult('Please select your comfort level with emotional topics.', 'error');
            return;
        }
        
        // Process the submission
        const finalStress = selectedStress.value === 'other' ? otherStress : selectedStress.value;
        const finalResponse = selectedResponse.value === 'other' ? otherResponse : responseDisplayText[selectedResponse.value];
        const finalTone = selectedTone.value === 'other' ? otherTone : toneDisplayText[selectedTone.value];
        const finalComfort = comfortDisplayText[selectedComfort.value];
        
        // Simulate form processing
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
        
        setTimeout(() => {
            showResult(`Thank you, ${name}! We've recorded your email: ${email}. Your main stress cause is: "${finalStress}". You prefer others to: "${finalResponse}" when they notice stress signs in your messages. You find a "${finalTone}" tone most comforting when stressed. Your comfort level with emotional topics is: ${finalComfort}. This information will help us provide better support.`, 'success');
            
            // Reset form after successful submission
            setTimeout(() => {
                form.reset();
                otherGroup.style.display = 'none';
                otherInput.required = false;
                responseOtherGroup.style.display = 'none';
                otherResponseInput.required = false;
                toneOtherGroup.style.display = 'none';
                otherToneInput.required = false;
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Survey';
                resultDiv.style.display = 'none';
            }, 5000);
        }, 1000);
    });

    // Function to show result messages
    function showResult(message, type) {
        resultDiv.textContent = message;
        resultDiv.className = `result ${type}`;
        resultDiv.style.display = 'block';
        
        // Scroll to result
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Add some interactive feedback
    nameInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    nameInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });

    emailInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    emailInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });

    otherInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    otherInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });

    otherResponseInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    otherResponseInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });

    otherToneInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });

    otherToneInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });

    // Add keyboard navigation support
    nameInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
        }
    });

    emailInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
        }
    });

    otherInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
        }
    });

    otherResponseInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
        }
    });

    otherToneInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
        }
    });
});
