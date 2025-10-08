// utils/sendForm.js

// Validation functions
const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    return 'Full name is required';
  }
  if (name.trim().length < 2) {
    return 'Full name must be at least 2 characters long';
  }
  if (name.trim().length > 50) {
    return 'Full name must be less than 50 characters';
  }
  // Allow letters, spaces, hyphens, and apostrophes
  const nameRegex = /^[a-zA-Z\s\-'.]+$/;
  if (!nameRegex.test(name.trim())) {
    return 'Full name can only contain letters, spaces, hyphens, and apostrophes';
  }
  return null;
};

const validateContact = (contact) => {
  if (!contact || contact.trim().length === 0) {
    return 'Email or phone number is required';
  }
  const trimmedContact = contact.trim();

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Phone validation (supports international formats)
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$|^[\+]?[(]?[\d\s\-\(\)]{10,}$/;

  const isEmail = emailRegex.test(trimmedContact);
  const isPhone = phoneRegex.test(trimmedContact.replace(/[\s\-\(\)\.]/g, ''));

  if (!isEmail && !isPhone) {
    return 'Please enter a valid email address or phone number';
  }
  if (isEmail && trimmedContact.length > 254) {
    return 'Email address is too long';
  }
  if (isPhone && trimmedContact.replace(/[\s\-\(\)\.]/g, '').length > 15) {
    return 'Phone number is too long';
  }
  if (isPhone && trimmedContact.replace(/[\s\-\(\)\.]/g, '').length < 10) {
    return 'Phone number is too short';
  }
  return null;
};

const validateMessage = (message) => {
  if (!message || message.trim().length === 0) {
    return 'Message is required';
  }
  if (message.trim().length < 10) {
    return 'Message must be at least 10 characters long';
  }
  if (message.trim().length > 1000) {
    return 'Message must be less than 1000 characters';
  }
  return null;
};

export async function sendFormData(formData) {
  try {
    // Validate form data before sending
    const nameError = validateName(formData.name);
    const contactError = validateContact(formData.contact);
    const messageError = validateMessage(formData.message);

    // Collect all errors
    const errors = [];
    if (nameError) errors.push(nameError);
    if (contactError) errors.push(contactError);
    if (messageError) errors.push(messageError);

    // If there are validation errors, throw them
    if (errors.length > 0) {
      throw new Error(errors.join('\n'));
    }

    // ✅ Hardcoded recipient emails (Cody & Spencer only)
    const recipientEmails = [
      "cody@ramerchants.com",
      "spencer@ramerchants.com"
    ];

    // Determine if contact is email or phone for the subject
    const contactType = formData.contact.includes('@') ? 'Email' : 'Phone';

    // Send to each recipient
    const emailPromises = recipientEmails.map(async (email) => {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name.trim());
      formDataToSend.append('contact', formData.contact.trim());
      formDataToSend.append('contactType', contactType);
      formDataToSend.append('message', formData.message.trim());
      formDataToSend.append('_subject', `New Contact Form Submission from ${formData.name.trim()}`);
      formDataToSend.append('_template', 'table');
      formDataToSend.append('_captcha', 'false');

      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error(`Failed to send to ${email}`);
      }

      return response.json();
    });

    const results = await Promise.all(emailPromises);
    console.log('Emails sent successfully:', results);

    // Return success result
    return {
      success: true,
      message: 'Form submitted successfully! We will contact you soon.'
    };

  } catch (error) {
    console.error('Error sending emails:', error);

    // Return error result
    return {
      success: false,
      message: error.message
    };
  }
}

// Export validation functions for use in UI components
export { validateName, validateContact, validateMessage };
