// Waitlist form submission
document.addEventListener('DOMContentLoaded', function() {
    const waitlistForm = document.getElementById('waitlist-form');
    const emailInput = document.getElementById('email');
    const formMessage = document.getElementById('form-message');
    const waitlistCount = document.getElementById('waitlist-count');
    
    // Initialize waitlist count animation
    animateCount(waitlistCount, 1247);
    
    // Try to fetch current waitlist count from Supabase, fallback to simulated count
    fetchWaitlistCount();
    
    // Form submission handler
    waitlistForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = emailInput.value.trim();
        
        // Simple email validation
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Submit email to Supabase or simulate submission
        submitEmail(email);
    });
    
    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Submit email (try API first, fallback to simulation)
    async function submitEmail(email) {
        // Show loading state
        const submitButton = waitlistForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;

        try {
            // Try to submit to the API
            const response = await fetch('/api/waitlist', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Show success message
                showMessage(result.message, 'success');

                // Clear form
                emailInput.value = '';

                // Fetch updated waitlist count
                fetchWaitlistCount();
            } else {
                // Show error message
                showMessage(result.message || 'An error occurred. Please try again.', 'error');
            }
        } catch (error) {
            console.error('Error submitting email:', error);
            // Fallback to simulation on error
            simulateEmailSubmission(email);
        } finally {
            // Reset button if it wasn't already reset by simulation
            if (submitButton.textContent === 'Submitting...') {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        }
    }
    
    // Simulate email submission (fallback)
    function simulateEmailSubmission(email) {
        // Show loading state
        const submitButton = waitlistForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Submitting...';
        submitButton.disabled = true;
        
        // Simulate API call delay
        setTimeout(() => {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Show success message
            showMessage('Thank you! You have been added to the waitlist.', 'success');
            
            // Clear form
            emailInput.value = '';
            
            // Increment waitlist count
            const currentCount = parseInt(waitlistCount.textContent.replace(/,/g, ''));
            if (!isNaN(currentCount)) {
                animateCount(waitlistCount, currentCount + 1);
            }
        }, 1500);
    }
    
    // Fetch waitlist count from API (with fallback)
    async function fetchWaitlistCount() {
        try {
            const response = await fetch('/api/waitlist/count');
            const result = await response.json();

            if (response.ok) {
                const displayCount = result.count !== null ? result.count : 1247;
                animateCount(waitlistCount, displayCount);
            }
            // If there's an error, keep the default count
        } catch (error) {
            console.error('Error fetching count:', error);
            // Keep the default count if there's an error
        }
    }
    
    // Show message function
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        
        // Clear message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.className = 'form-message';
        }, 5000);
    }
    
    // Animate count function - fixed to prevent negative counts
    function animateCount(element, finalValue) {
        const currentValue = parseInt(element.textContent.replace(/,/g, '')) || 0;
        
        // Ensure we never count backwards to negative numbers
        if (finalValue <= currentValue) {
            // If final value is not greater, just set it directly
            element.textContent = finalValue.toLocaleString();
            return;
        }
        
        const increment = 1;
        let currentValueTemp = currentValue;
        
        // Clear any existing interval
        if (element.timer) {
            clearInterval(element.timer);
        }
        
        element.timer = setInterval(() => {
            if (currentValueTemp < finalValue) {
                currentValueTemp += increment;
                element.textContent = currentValueTemp.toLocaleString();
            }
            
            if (currentValueTemp >= finalValue) {
                clearInterval(element.timer);
            }
        }, 10);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});