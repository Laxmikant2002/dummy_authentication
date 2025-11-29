import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
    const [fullName, setFullName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [error, setError] = useState<string>('');
    const [success, setSuccess] = useState<string>('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // Validation
        if (!fullName || !email || !password || !confirmPassword) {
            setError('All the fields are mandatory');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        // Save user data to localStorage
        const userData = {
            fullName,
            email,
            password
        };
        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('isAuthenticated', 'true');
        
        setSuccess('Successfully Signed Up!');
        setTimeout(() => {
            navigate('/profile');
        }, 1500);
    };

    return (
        <div className='login-container'>
            <div className='login-card'>
                <h1>Signup</h1>
                <form onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <input
                            id="fullName"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder='Full Name'
                        />
                    </div>
                    <div className='form-group'>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='Email'
                        />
                    </div>
                    <div className='form-group'>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='Password'
                        />
                    </div>
                    <div className='form-group'>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder='Confirm Password'
                        />
                    </div>
                    {error && <div className='error-message'>{error}</div>}
                    {success && <div className='success-message'>{success}</div>}
                    <button type='submit'>
                        Signup
                    </button>
                </form>
            </div>
        </div>
    );
}