document.addEventListener('DOMContentLoaded', function() {
    // Copy functionality
    const copyCheckboxes = document.querySelectorAll('.copy');
    copyCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                const sourceId = this.closest('.form-group').querySelector('input[type="text"], input[type="tel"]').id;
                const targetId = this.dataset.target;
                const sourceValue = document.getElementById(sourceId).value;
                document.getElementById(targetId).value = sourceValue;
                
                // Disable the target field when copying
                document.getElementById(targetId).disabled = true;
            } else {
                const targetId = this.dataset.target;
                document.getElementById(targetId).disabled = false;
                document.getElementById(targetId).value = '';
            }
        });
    });

    const form = document.getElementById('addressForm');
    form.addEventListener('submit', function(event) {
        let isValid = true;
        
        // Clear previous error messages
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        
        // Validate all required fields
        const inputs = form.querySelectorAll('input[required]');
        inputs.forEach(input => {
            if (!input.checkValidity()) {
                isValid = false;
                showValidationError(input);
            }
        });
        
        if (!isValid) {
            event.preventDefault();
            alert('Please fill out all required fields correctly.');
        } else {
            alert('Form submitted successfully!');
            // In a real application, you would submit the form here
            // form.submit();
        }
    });

    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            if (!this.checkValidity()) {
                showValidationError(this);
            } else {
                removeValidationError(this);
            }
        });
    });
});

function showValidationError(input) {
    // Remove any existing error message
    removeValidationError(input);
    
    // Create error message element
    const error = document.createElement('div');
    error.className = 'error-message';
    
    // Set custom error messages based on validation issues
    if (input.validity.valueMissing) {
        error.textContent = 'This field is required.';
    } else if (input.validity.patternMismatch) {
        if (input.id.includes('Zip')) {
            error.textContent = 'Please enter a valid ZIP code (e.g., 12345 or 12345-6789).';
        } else if (input.id.includes('Phone')) {
            error.textContent = 'Please enter a valid phone number (e.g., 5551234567).';
        }
    }

    input.insertAdjacentElement('afterend', error);
}

function removeValidationError(input) {
    const error = input.nextElementSibling;
    if (error && error.classList.contains('error-message')) {
        error.remove();
    }
}