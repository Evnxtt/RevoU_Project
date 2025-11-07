// Function to display a welcome message with the visitor's name
function displayGreeting() {
    // Prompt the user for their name
    const visitorName = prompt("Welcome to GiantTech.id! Please enter your name:");
    
    // Check if the visitor entered a name
    if (visitorName && visitorName.trim() !== "") {
        // Display the name in the greeting area
        document.getElementById('visitorName').textContent = visitorName.trim();
    } else {
        // If no name was entered, keep the default greeting
        document.getElementById('visitorName').textContent = 'Guest';
    }
}

// Form validation and submission function
function setupContactForm() {
    const form = document.getElementById('contactForm');
    const resultDiv = document.getElementById('formResult');
    const resultName = document.getElementById('resultName');
    const resultEmail = document.getElementById('resultEmail');
    const resultPhone = document.getElementById('resultPhone');
    const resultMessage = document.getElementById('resultMessage');
    
    // Add submit event listener
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent default form submission
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validation flags
        let isValid = true;
        
        // Clear previous error messages
        document.getElementById('nameError').textContent = '';
        document.getElementById('emailError').textContent = '';
        document.getElementById('phoneError').textContent = '';
        document.getElementById('messageError').textContent = '';
        
        // Validate name
        if (!name) {
            document.getElementById('nameError').textContent = 'Name is required.';
            isValid = false;
        }
        
        // Validate email
        if (!email) {
            document.getElementById('emailError').textContent = 'Email is required.';
            isValid = false;
        } else if (!isValidEmail(email)) {
            document.getElementById('emailError').textContent = 'Please enter a valid email address.';
            isValid = false;
        }
        
        // Validate phone (if provided, should be valid format)
        if (phone && !isValidPhone(phone)) {
            document.getElementById('phoneError').textContent = 'Please enter a valid phone number.';
            isValid = false;
        }
        
        // Validate message
        if (!message) {
            document.getElementById('messageError').textContent = 'Message is required.';
            isValid = false;
        }
        
        // If form is valid, show the results
        if (isValid) {
            resultName.textContent = name;
            resultEmail.textContent = email;
            resultPhone.textContent = phone || 'Not provided';
            resultMessage.textContent = message;
            
            resultDiv.classList.remove('d-none');
            
            // Scroll to results
            resultDiv.scrollIntoView({ behavior: 'smooth' });
            
            // Reset form
            form.reset();
        }
    });
}

// Helper function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Helper function to validate phone number
function isValidPhone(phone) {
    // Basic phone validation: allows digits, spaces, hyphens, parentheses, and plus signs
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{7,15}$/;
    return phoneRegex.test(phone);
}

// Initialize when the page loads
document.addEventListener('DOMContentLoaded', function() {
    displayGreeting();
    setupContactForm();
});