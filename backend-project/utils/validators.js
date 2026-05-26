// Rwandan phone number validation
// Accepts: +2507XXXXXXXX, 07XXXXXXXX, 7XXXXXXXX
const validatePhoneNumber = (phone) => {
    if (!phone) return { valid: false, message: "Phone number is required" };

    const cleaned = phone.replace(/\s+/g, '');
    const rwandanRegex = /^(\+2507\d{8}|07\d{8}|7\d{8})$/;

    if (!rwandanRegex.test(cleaned)) {
        return {
            valid: false,
            message: "Phone number must be a valid Rwandan format: +2507XXXXXXXX, 07XXXXXXXX, or 7XXXXXXXX"
        };
    }

    return { valid: true };
};

// Password strength validation
// Min 8 chars, at least 1 uppercase, 1 lowercase, 1 number, 1 special character
const validatePassword = (password) => {
    if (!password) return { valid: false, message: "Password is required" };

    if (password.length < 8) {
        return { valid: false, message: "Password must be at least 8 characters long" };
    }

    if (!/[A-Z]/.test(password)) {
        return { valid: false, message: "Password must contain at least one uppercase letter" };
    }

    if (!/[a-z]/.test(password)) {
        return { valid: false, message: "Password must contain at least one lowercase letter" };
    }

    if (!/\d/.test(password)) {
        return { valid: false, message: "Password must contain at least one number" };
    }

    if (!/[!@#$%^&*(),.?":{}|<>_\-]/.test(password)) {
        return { valid: false, message: "Password must contain at least one special character (!@#$%^&*)" };
    }

    return { valid: true };
};

// Username validation
// Alphanumeric, 3-20 characters, no special chars except underscore
const validateUsername = (username) => {
    if (!username) return { valid: false, message: "Username is required" };

    if (username.length < 3 || username.length > 20) {
        return { valid: false, message: "Username must be between 3 and 20 characters" };
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return { valid: false, message: "Username can only contain letters, numbers, and underscores" };
    }

    return { valid: true };
};

// Email validation
const validateEmail = (email) => {
    if (!email) return { valid: false, message: "Email is required" };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { valid: false, message: "Please provide a valid email address" };
    }

    return { valid: true };
};

module.exports = {
    validatePhoneNumber,
    validatePassword,
    validateUsername,
    validateEmail
};
