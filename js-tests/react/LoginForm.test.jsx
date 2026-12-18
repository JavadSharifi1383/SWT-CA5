import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '../../js/react/LoginForm';

describe('LoginForm component', () => {

    test('renders the email, password, and submit controls', () => {
        render(<LoginForm />);
        const emailInput = screen.getByLabelText('Email');
        const passwordInput = screen.getByLabelText('Password');
        const loginButton = screen.getByRole('button', {
            name: 'Log in'
        });
        expect(emailInput).toBeInTheDocument();
        expect(passwordInput).toBeInTheDocument();
        expect(loginButton).toBeInTheDocument();
    });

    test('submits the entered credentials through the onSubmit callback', async () => {
        const user = userEvent.setup();
        const mockSubmit = jest.fn();
        render(<LoginForm onSubmit={mockSubmit} />);
        const emailInput = screen.getByLabelText('Email');
        const passwordInput = screen.getByLabelText('Password');
        const loginButton = screen.getByRole('button', {
            name: 'Log in'
        });
        await user.type(emailInput, 'ali@example.com');
        await user.type(passwordInput, '12345678');
        expect(emailInput).toHaveValue('ali@example.com');
        expect(passwordInput).toHaveValue('12345678');
        await user.click(loginButton);
        expect(mockSubmit).toHaveBeenCalledTimes(1);
        expect(mockSubmit).toHaveBeenCalledWith({
            email: 'ali@example.com',
            password: '12345678'
        });
    });

    test('does not submit when both fields are empty', async () => {
        const user = userEvent.setup();
        const mockSubmit = jest.fn();
        render(<LoginForm onSubmit={mockSubmit} />);
        const loginButton = screen.getByRole('button', {
            name: 'Log in'
        });
        await user.click(loginButton);
        expect(mockSubmit).not.toHaveBeenCalled();
    });

    test('does not submit when password is empty', async () => {
        const user = userEvent.setup();
        const mockSubmit = jest.fn();
        render(<LoginForm onSubmit={mockSubmit} />);
        await user.type(
            screen.getByLabelText('Email'),
            'ali@example.com'
        );
        await user.click(
            screen.getByRole('button', { name: 'Log in' })
        );
        expect(mockSubmit).not.toHaveBeenCalled();
    });

    test('does not submit when email is empty', async () => {
        const user = userEvent.setup();
        const mockSubmit = jest.fn();
        render(<LoginForm onSubmit={mockSubmit} />);
        await user.type(
            screen.getByLabelText('Password'),
            '12345678'
        );
        await user.click(
            screen.getByRole('button', { name: 'Log in' })
        );
        expect(mockSubmit).not.toHaveBeenCalled();
    });
});
