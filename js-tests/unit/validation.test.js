const { isValidEmail, validateRegistration } = require('../../src/main/resources/static/js/validation.js');

describe('registration validation', () => {
    const validForm = {
        displayName: 'Ali',
        email: 'ali@example.com',
        password: '12345678'
    };

    test('accepts a valid email address', () => {
        const email = 'ali@example.com';
        const result = isValidEmail(email);
        expect(result).toBe(true);
    });

    test('rejects an invalid email address', () => {
        const email = 'ali@example';
        const result = isValidEmail(email);
        expect(result).toBe(false);
    });

    test('rejects an empty email address', () => {
        const email = '';
        const result = isValidEmail(email);
        expect(result).toBe(false);
    });

    test('rejects a non-string email', () => {
        const email = null;
        const result = isValidEmail(email);
        expect(result).toBe(false);
    });

    test('accepts a complete valid registration form', () => {
        const result = validateRegistration(validForm);
        expect(result).toEqual({
            isValid: true,
            errors: []
        });
    });

    test('rejects an empty display name', () => {
        const formData = {
            ...validForm,
            displayName: ''
        };
        const result = validateRegistration(formData);
        expect(result).toEqual({
            isValid: false,
            errors: ['Please enter your name.']
        });
    });

    test('rejects an invalid registration email', () => {
        const formData = {
            ...validForm,
            email: 'invalid-email'
        };
        const result = validateRegistration(formData);
        expect(result).toEqual({
            isValid: false,
            errors: ['Please enter a valid email address.']
        });
    });

    test('rejects a short password', () => {
        const formData = {
            ...validForm,
            password: '1234567'
        };
        const result = validateRegistration(formData);
        expect(result).toEqual({
            isValid: false,
            errors: ['Password must contain at least 8 characters.']
        });
    });

    test('handles an empty form object', () => {
        const formData = {};
        const result = validateRegistration(formData);
        expect(result).toEqual({
            isValid: false,
            errors: [
                'Please enter your name.',
                'Please enter a valid email address.',
                'Password must contain at least 8 characters.'
            ]
        });
    });

    test('handles an incomplete form object', () => {
        const formData = {
            email: 'ali@example.com',
            password: '12345678'
        };
        const result = validateRegistration(formData);
        expect(result).toEqual({
            isValid: false,
            errors: ['Please enter your name.']
        });
    });

    test('handles null input', () => {
        const result = validateRegistration(null);
        expect(result).toEqual({
            isValid: false,
            errors: [
                'Please enter your name.',
                'Please enter a valid email address.',
                'Password must contain at least 8 characters.'
            ]
        });
    });
});
