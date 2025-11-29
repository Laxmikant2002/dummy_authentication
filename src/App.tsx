import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login.tsx';
import Profile from './components/Profile.tsx';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;