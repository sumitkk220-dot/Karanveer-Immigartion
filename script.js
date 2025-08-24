// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const service = formData.get('service');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !service || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Thank you! Your message has been sent successfully.', 'success');
            
            // Reset form
            this.reset();
        });
    }

    // Service buttons functionality
    const serviceButtons = document.querySelectorAll('.bg-primary, .bg-secondary, .bg-accent, .bg-purple-500');
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const serviceName = this.closest('.bg-white').querySelector('h3').textContent;
            showNotification(`You clicked on ${serviceName}. Redirecting to service details...`, 'info');
            
            // Simulate redirect delay
            setTimeout(() => {
                // In a real application, this would redirect to a service page
                console.log(`Redirecting to ${serviceName} service page`);
            }, 2000);
        });
    });

    // Hero section buttons
    const getStartedBtn = document.querySelector('.bg-secondary');
    const learnMoreBtn = document.querySelector('.border-2');
    
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Add scroll effects
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('nav');
        if (window.scrollY > 100) {
            navbar.classList.add('bg-white/95', 'backdrop-blur-sm');
        } else {
            navbar.classList.remove('bg-white/95', 'backdrop-blur-sm');
        }
    });

    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);

    // Observe all sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification fixed top-24 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform transition-all duration-300 translate-x-full`;
    
    // Set notification content based on type
    let bgColor, icon, iconColor;
    switch(type) {
        case 'success':
            bgColor = 'bg-green-500';
            icon = 'fas fa-check-circle';
            iconColor = 'text-green-100';
            break;
        case 'error':
            bgColor = 'bg-red-500';
            icon = 'fas fa-exclamation-circle';
            iconColor = 'text-red-100';
            break;
        case 'info':
        default:
            bgColor = 'bg-blue-500';
            icon = 'fas fa-info-circle';
            iconColor = 'text-blue-100';
            break;
    }
    
    notification.className += ` ${bgColor} text-white`;
    
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="${icon} ${iconColor} text-xl mr-3"></i>
            <span class="flex-1">${message}</span>
            <button class="ml-3 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .animate-fade-in {
        animation: fadeIn 0.8s ease-out forwards;
    }
    
    section {
        opacity: 0;
        transform: translateY(30px);
    }
    
    section.animate-fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .notification {
        animation: slideIn 0.3s ease-out forwards;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
        }
        to {
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Add loading animation for service cards
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.bg-white.p-6.rounded-xl');
    
    serviceCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Add hover effects for service cards
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.bg-white.p-6.rounded-xl');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Form validation enhancement
function validateForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Clear previous error states
    clearFormErrors();
    
    if (!name) {
        showFieldError('name', 'Name is required');
        isValid = false;
    }
    
    if (!email) {
        showFieldError('email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!service) {
        showFieldError('service', 'Please select a service');
        isValid = false;
    }
    
    if (!message) {
        showFieldError('message', 'Message is required');
        isValid = false;
    }
    
    return isValid;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-red-500 text-sm mt-1';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
    field.classList.add('border-red-500');
}

function clearFormErrors() {
    const errorMessages = document.querySelectorAll('.text-red-500');
    const errorFields = document.querySelectorAll('.border-red-500');
    
    errorMessages.forEach(error => error.remove());
    errorFields.forEach(field => field.classList.remove('border-red-500'));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Enhanced form submission with WhatsApp and Email integration
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                // Get form data
                const formData = new FormData(this);
                const name = formData.get('name');
                const email = formData.get('email');
                const service = formData.get('service');
                const message = formData.get('message');
                
                            // Create WhatsApp message
            const whatsappMessage = `*New Karanveer Immigration Inquiry*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Service:* ${service}%0A*Message:* ${message}%0A%0A*Submitted via website contact form*`;
                const whatsappUrl = `https://wa.me/918558020718?text=${whatsappMessage}`;
                
                // Create email content
                const emailSubject = `New Karanveer Immigration Inquiry - ${service}`;
                const emailBody = `New inquiry received from the website:%0A%0AName: ${name}%0AEmail: ${email}%0AService: ${service}%0AMessage: ${message}%0A%0APlease respond to this inquiry within 24 hours.`;
                const emailUrl = `mailto:ss032317@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;
                
                // Show success message with options
                showNotification('Form submitted successfully! Choose how to send the data:', 'success');
                
                // Create and show action buttons
                setTimeout(() => {
                    showActionButtons(whatsappUrl, emailUrl, name, email, service, message);
                }, 1000);
                
                // Reset form and button
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});

// Handle application form submission
document.addEventListener('DOMContentLoaded', function() {
    const applicationForm = document.getElementById('application-form');
    if (applicationForm) {
        applicationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const firstName = formData.get('firstName');
            const lastName = formData.get('lastName');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const dateOfBirth = formData.get('dateOfBirth');
            const nationality = formData.get('nationality');
            const studyCountry = formData.get('studyCountry');
            const university = formData.get('university');
            const course = formData.get('course');
            const courseLevel = formData.get('courseLevel');
            const intake = formData.get('intake');
            const duration = formData.get('duration');
            const tuitionFee = formData.get('tuitionFee');
            const livingExpenses = formData.get('livingExpenses');
            const fundingSource = formData.get('fundingSource');
            const bankStatement = formData.get('bankStatement');
            const previousVisa = formData.get('previousVisa');
            const questions = formData.get('questions');
            const newsletter = formData.get('newsletter') ? 'Yes' : 'No';
            
            // Basic validation
            if (!firstName || !lastName || !email || !phone || !dateOfBirth || !nationality || 
                !studyCountry || !university || !course || !courseLevel || !intake || !duration || 
                !tuitionFee || !livingExpenses || !fundingSource || !bankStatement) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Phone validation
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
                showNotification('Please enter a valid phone number', 'error');
                return;
            }
            
            // Create WhatsApp message for application
            const whatsappMessage = `*New Study Visa Application*%0A%0A*Personal Information:*%0A*Name:* ${firstName} ${lastName}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*DOB:* ${dateOfBirth}%0A*Nationality:* ${nationality}%0A%0A*Academic Information:*%0A*Country:* ${studyCountry}%0A*University:* ${university}%0A*Course:* ${course}%0A*Level:* ${courseLevel}%0A*Intake:* ${intake}%0A*Duration:* ${duration}%0A%0A*Financial Information:*%0A*Tuition Fee:* $${tuitionFee}%0A*Living Expenses:* $${livingExpenses}%0A*Funding:* ${fundingSource}%0A*Bank Statement:* ${bankStatement}%0A%0A*Additional Info:*%0A*Previous Visa:* ${previousVisa || 'None'}%0A*Questions:* ${questions || 'None'}%0A*Newsletter:* ${newsletter}%0A%0A*Submitted via Study Visa application form*`;
            const whatsappUrl = `https://wa.me/918558020718?text=${whatsappMessage}`;
            
            // Create email content for application
            const emailSubject = `New Study Visa Application - ${studyCountry} - Karanveer Immigration`;
            const emailBody = `New study visa application received from the website:%0A%0A*Personal Information:*%0AName: ${firstName} ${lastName}%0AEmail: ${email}%0APhone: ${phone}%0ADate of Birth: ${dateOfBirth}%0ANationality: ${nationality}%0A%0A*Academic Information:*%0AStudy Country: ${studyCountry}%0AUniversity: ${university}%0ACourse: ${course}%0ACourse Level: ${courseLevel}%0AIntake: ${intake}%0ADuration: ${duration}%0A%0A*Financial Information:*%0ATuition Fee: $${tuitionFee}%0ALiving Expenses: $${livingExpenses}%0AFunding Source: ${fundingSource}%0ABank Statement: ${bankStatement}%0A%0A*Additional Information:*%0APrevious Visa Applications: ${previousVisa || 'None'}%0AQuestions: ${questions || 'None'}%0ANewsletter Subscription: ${newsletter}%0A%0APlease process this application and contact the applicant within 24 hours.`;
            const emailUrl = `mailto:ss032317@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;
            
            // Show success message with options
            showNotification('Application submitted successfully! Choose how to send the data:', 'success');
            
            // Create and show action buttons
            setTimeout(() => {
                showActionButtons(whatsappUrl, emailUrl, `${firstName} ${lastName}`, email, 'Study Visa Application', `Country: ${studyCountry}, Course: ${course}, University: ${university}`);
            }, 1000);
            
            // Reset form and close modal
            this.reset();
            toggleApplicationModal();
        });
    }
});

// Handle consultation form submission
document.addEventListener('DOMContentLoaded', function() {
    const consultationForm = document.getElementById('consultation-form');
    if (consultationForm) {
        consultationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const country = formData.get('country');
            const course = formData.get('course');
            const intake = formData.get('intake');
            const budget = formData.get('budget');
            const message = formData.get('message');
            const newsletter = formData.get('newsletter') ? 'Yes' : 'No';
            
            // Basic validation
            if (!name || !email || !phone || !country || !course || !intake || !budget) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Phone validation
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
                showNotification('Please enter a valid phone number', 'error');
                return;
            }
            
            // Create WhatsApp message for consultation
            const whatsappMessage = `*New Study Visa Consultation Request*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Preferred Country:* ${country}%0A*Course Level:* ${course}%0A*Intake:* ${intake}%0A*Budget:* ${budget}%0A*Additional Info:* ${message || 'None'}%0A*Newsletter:* ${newsletter}%0A%0A*Submitted via Study Visa consultation form*`;
            const whatsappUrl = `https://wa.me/918558020718?text=${whatsappMessage}`;
            
            // Create email content for consultation
            const emailSubject = `New Study Visa Consultation Request - ${country} - Karanveer Immigration`;
            const emailBody = `New consultation request received from the website:%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0APreferred Country: ${country}%0ACourse Level: ${course}%0AIntake: ${intake}%0ABudget: ${budget}%0AAdditional Information: ${message || 'None'}%0ANewsletter Subscription: ${newsletter}%0A%0APlease contact this potential client within 24 hours to schedule a consultation.`;
            const emailUrl = `mailto:ss032317@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;
            
            // Show success message with options
            showNotification('Consultation request submitted successfully! Choose how to send the data:', 'success');
            
            // Create and show action buttons
            setTimeout(() => {
                showActionButtons(whatsappUrl, emailUrl, name, email, 'Study Visa Consultation', `Country: ${country}, Course: ${course}, Intake: ${intake}, Budget: ${budget}`);
            }, 1000);
            
            // Reset form and close modal
            this.reset();
            toggleConsultationModal();
        });
    }
});

// Function to show action buttons for WhatsApp and Email
function showActionButtons(whatsappUrl, emailUrl, name, email, service, message) {
    // Remove existing action buttons
    const existingButtons = document.querySelector('.action-buttons-container');
    if (existingButtons) {
        existingButtons.remove();
    }
    
    // Create action buttons container
    const actionContainer = document.createElement('div');
    actionContainer.className = 'action-buttons-container fixed top-32 right-4 z-50 bg-white p-4 rounded-lg shadow-xl border-2 border-gray-200 max-w-sm';
    
    actionContainer.innerHTML = `
        <div class="mb-3">
            <h4 class="font-semibold text-gray-800 mb-2">Send Inquiry Data:</h4>
            <div class="text-sm text-gray-600 mb-3">
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Service:</strong> ${service}</p>
                <p><strong>Message:</strong> ${message}</p>
            </div>
        </div>
        <div class="flex flex-col space-y-2">
            <a href="${whatsappUrl}" target="_blank" class="flex items-center justify-center bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors">
                <i class="fab fa-whatsapp mr-2"></i>
                Send via WhatsApp
            </a>
            <a href="${emailUrl}" class="flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors">
                <i class="fas fa-envelope mr-2"></i>
                Send via Email
            </a>
            <button onclick="this.parentElement.parentElement.remove()" class="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors">
                Close
            </button>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(actionContainer);
    
    // Auto remove after 30 seconds
    setTimeout(() => {
        if (actionContainer.parentElement) {
            actionContainer.remove();
        }
    }, 30000);
}

// Modal contact form functionality
function toggleContactModal() {
    const modal = document.getElementById('contact-modal');
    if (modal) {
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) {
            // Focus on first input when modal opens
            document.getElementById('modal-name').focus();
        }
    }
}

// Study Visa Consultation Modal functionality
function toggleConsultationModal() {
    const modal = document.getElementById('consultation-modal');
    if (modal) {
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) {
            // Focus on first input when modal opens
            document.getElementById('consultation-name').focus();
        }
    }
}

// Study Visa Application Modal functionality
function toggleApplicationModal() {
    const modal = document.getElementById('application-modal');
    if (modal) {
        modal.classList.toggle('hidden');
        if (!modal.classList.contains('hidden')) {
            // Focus on first input when modal opens
            document.getElementById('app-first-name').focus();
        }
    }
}

// Handle modal contact form submission
document.addEventListener('DOMContentLoaded', function() {
    const modalContactForm = document.getElementById('modal-contact-form');
    if (modalContactForm) {
        modalContactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const service = formData.get('service');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !service || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Create WhatsApp message
            const whatsappMessage = `*New Karanveer Immigration Inquiry*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Service:* ${service}%0A*Message:* ${message}%0A%0A*Submitted via website contact form*`;
            const whatsappUrl = `https://wa.me/918558020718?text=${whatsappMessage}`;
            
            // Create email content
            const emailSubject = `New Karanveer Immigration Inquiry - ${service}`;
            const emailBody = `New inquiry received from the website:%0A%0AName: ${name}%0AEmail: ${email}%0AService: ${service}%0AMessage: ${message}%0A%0APlease respond to this inquiry within 24 hours.`;
            const emailUrl = `mailto:ss032317@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;
            
            // Show success message with options
            showNotification('Form submitted successfully! Choose how to send the data:', 'success');
            
            // Create and show action buttons
            setTimeout(() => {
                showActionButtons(whatsappUrl, emailUrl, name, email, service, message);
            }, 1000);
            
            // Reset form and close modal
            this.reset();
            toggleContactModal();
        });
    }
});
