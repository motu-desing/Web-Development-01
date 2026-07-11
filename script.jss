/**
 * CodeLab - Main Page JavaScript
 * Handles form submission and shows success message ONLY after clicking Register
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('✅ JavaScript loaded successfully!');
    
    // Get elements
    const form = document.getElementById('myForm');
    const nameInput = document.getElementById('name');
    const successMessage = document.getElementById('successMessage');
    const userDisplay = document.getElementById('userDisplay');

    // Make sure success message is hidden when page loads
    successMessage.style.display = 'none';
    console.log('ℹ️ Success message is hidden. Waiting for user to click Register...');

    // Check if form exists
    if (!form) {
        console.error('❌ Form not found!');
        return;
    }

    // Add submit event listener to form
    form.addEventListener('submit', function(event) {
        // Prevent page reload
        event.preventDefault();
        
        console.log('📝 Register button clicked!');

        // Get the name value and trim whitespace
        let name = nameInput.value.trim();

        // Validate: Check if name is empty
        if (name === '') {
            // Show error message
            alert('⚠️ Please enter your name.');
            
            // Add error styling to input
            nameInput.classList.add('error');
            
            // Focus on the input field
            nameInput.focus();

            // Remove error styling after 1 second
            setTimeout(function() {
                nameInput.classList.remove('error');
            }, 1000);
            
        } else {
            // Valid name - Show success message!
            showSuccessMessage(name);
        }
    });

    // Function to show success message (called ONLY when Register is clicked with valid name)
    function showSuccessMessage(name) {
        console.log('✅ Valid name entered. Showing success message for:', name);
        
        // Display user name in success message
        userDisplay.textContent = '👋 Welcome, ' + name + '!';
        
        // Show success message (change from display:none to display:block)
        successMessage.style.display = 'block';
        console.log('✅ Success message is now VISIBLE!');
        
        // Hide the form
        form.style.display = 'none';
        console.log('✅ Form is now HIDDEN!');
        
        // Scroll to success message after a small delay
        setTimeout(function() {
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 300);
        
        // Save to localStorage (optional)
        localStorage.setItem('username', name);
    }

    // Remove error class when user starts typing
    nameInput.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            this.classList.remove('error');
        }
    });

    console.log('✅ Event listeners attached successfully!');
    console.log('💡 Enter a name and click Register to see the success message!');
});

// Global function to reset the form (called when "Register Another User" is clicked)
function resetForm() {
    console.log('🔄 Reset button clicked!');
    
    // Get elements
    const form = document.getElementById('myForm');
    const nameInput = document.getElementById('name');
    const successMessage = document.getElementById('successMessage');
    
    // Clear the input field
    nameInput.value = '';
    
    // Hide success message (set back to display:none)
    successMessage.style.display = 'none';
    console.log('✅ Success message is now HIDDEN again!');
    
    // Show the form again
    form.style.display = 'block';
    console.log('✅ Form is now VISIBLE again!');
    
    // Focus on the input field
    nameInput.focus();
    
    // Remove any error styling
    nameInput.classList.remove('error');
    
    console.log('✅ Form reset complete. Ready for new registration!');
}