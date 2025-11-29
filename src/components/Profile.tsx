import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

interface UserData {
    fullName: string;
    email: string;
    password: string;
}

export default function Profile() {
    const navigate = useNavigate();
    const [user] = useState<UserData | null>(() => {
        // Initialize state from localStorage
        const isAuthenticated = localStorage.getItem('isAuthenticated');
        if (!isAuthenticated) {
            return null;
        }
        const userData = localStorage.getItem('userData');
        return userData ? JSON.parse(userData) : null;
    });

    useEffect(() => {
        // Redirect if not authenticated
        if (!user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleLogout = () => {
        localStorage.removeItem('userData');
        localStorage.removeItem('isAuthenticated');
        navigate('/');
    };

    if (!user) return <div className="loading">Loading...</div>;

    return (
        <div className="profile-container">
            <div className="profile-card">
                <h1 className="profile-title">Profile</h1>
                
                <div className="profile-info-simple">
                    <div className="info-row">
                        <span className="info-label">Full Name :</span>
                        <span className="info-value">{user.fullName}</span>
                    </div>
                    <div className="info-row">
                        <span className="info-label">Email :</span>
                        <span className="info-value">{user.email}</span>
                    </div>
                    <div className="info-row">
                        <span className="info-label">Password :</span>
                        <span className="info-value">{'•'.repeat(user.password.length)}</span>
                    </div>
                </div>

                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
        </div>
    );
}