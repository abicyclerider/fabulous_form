document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('user-form');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    
    // Get all inputs with validation
    const inputs = form.querySelectorAll('input[required], input[pattern]');
    
    // Add real-time validation for each input
    inputs.forEach(input => {
        const errorSpan = input.nextElementSibling;
        
        // Validate on input (real-time)
        input.addEventListener('input', function() {
            validateField(input, errorSpan);
        });
        
        // Validate on blur (when user leaves field)
        input.addEventListener('blur', function() {
            validateField(input, errorSpan);
        });
        
        // Clear validation styling on focus
        input.addEventListener('focus', function() {
            errorSpan.textContent = '';
        });
    });
    
    // Custom validation for password confirmation
    confirmPasswordInput.addEventListener('input', function() {
        validatePasswordMatch();
    });
    
    passwordInput.addEventListener('input', function() {
        if (confirmPasswordInput.value) {
            validatePasswordMatch();
        }
    });
    
    // Form submission validation
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Validate all fields
        inputs.forEach(input => {
            const errorSpan = input.nextElementSibling;
            if (!validateField(input, errorSpan)) {
                isValid = false;
            }
        });
        
        // Validate password match
        if (!validatePasswordMatch()) {
            isValid = false;
        }
        
        if (isValid) {
            // Form is valid - you can submit or process the data
            alert('Form submitted successfully!');
            // In a real application, you would submit the form here
            // form.submit();
        } else {
            // Focus on first invalid field
            const firstInvalidField = form.querySelector('input:invalid');
            if (firstInvalidField) {
                firstInvalidField.focus();
            }
        }
    });
    
    function validateField(input, errorSpan) {
        // Clear previous custom validity
        input.setCustomValidity('');
        
        if (!input.checkValidity()) {
            // Use custom messages for better UX
            if (input.validity.valueMissing) {
                errorSpan.textContent = `${getFieldName(input)} is required.`;
            } else if (input.validity.tooShort) {
                errorSpan.textContent = `${getFieldName(input)} must be at least ${input.minLength} characters.`;
            } else if (input.validity.tooLong) {
                errorSpan.textContent = `${getFieldName(input)} must be no more than ${input.maxLength} characters.`;
            } else if (input.validity.patternMismatch) {
                errorSpan.textContent = getPatternErrorMessage(input);
            } else if (input.validity.typeMismatch) {
                errorSpan.textContent = `Please enter a valid ${input.type}.`;
            } else {
                errorSpan.textContent = input.title || 'Please enter a valid value.';
            }
            return false;
        } else {
            errorSpan.textContent = '';
            return true;
        }
    }
    
    function validatePasswordMatch() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const errorSpan = confirmPasswordInput.nextElementSibling;
        
        if (confirmPassword && password !== confirmPassword) {
            confirmPasswordInput.setCustomValidity('Passwords do not match.');
            errorSpan.textContent = 'Passwords do not match.';
            return false;
        } else {
            confirmPasswordInput.setCustomValidity('');
            errorSpan.textContent = '';
            return true;
        }
    }
    
    function getFieldName(input) {
        const label = document.querySelector(`label[for="${input.id}"]`);
        return label ? label.textContent.toLowerCase() : input.name;
    }
    
    function getPatternErrorMessage(input) {
        switch(input.id) {
            case 'first-name':
            case 'last-name':
                return 'Name should contain only letters and spaces.';
            case 'password':
                return 'Password must contain at least 8 characters with uppercase, lowercase, number and special character.';
            case 'phone':
                return 'Please enter a valid phone number format.';
            default:
                return 'Please enter a valid format.';
        }
    }
});