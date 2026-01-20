import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '@testing-library/react'
import { AuthForm } from '@/components/auth-form'

// Mock the server actions
jest.mock('@/app/(auth)/login/actions', () => ({
    login: jest.fn().mockResolvedValue({}),
    signup: jest.fn().mockResolvedValue({}),
}))

// Mock useRouter
jest.mock('next/navigation', () => ({
    useRouter() {
        return {
            push: jest.fn(),
            replace: jest.fn(),
        };
    },
    redirect: jest.fn(),
}))

describe('AuthForm', () => {
    it('renders login form by default', () => {
        render(<AuthForm />)
        expect(screen.getByText('Welcome Back')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
    })

    it('toggles to signup form', () => {
        render(<AuthForm />)
        const toggleButton = screen.getByText('Sign up')
        fireEvent.click(toggleButton)
        expect(screen.getByText('Join F-STORE')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
    })
})
