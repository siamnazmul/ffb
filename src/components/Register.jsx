import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { getRandomSavageMessage } from '../mock';
import { Toaster } from './ui/toaster';

const Register = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [showSavage, setShowSavage] = useState(false);
  const [savageMessage, setSavageMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = getRandomSavageMessage();
    setSavageMessage(message);
    setShowSavage(true);
    
    setTimeout(() => {
      const userData = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
      };
      onLogin(userData);
    }, 2500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#f0f2f5' }}>
      <Toaster />
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-lg border-0 rounded-lg">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold mb-2" style={{ color: '#1877f2' }}>
              fakebook
            </h1>
            <h2 className="text-2xl font-semibold mb-2">Create Your Fake Account</h2>
            <p className="text-gray-600">It's fake, fun, and totally pointless!</p>
          </div>

          {showSavage ? (
            <div className="text-center space-y-4 py-8">
              <div className="text-6xl mb-4">🤡</div>
              <p className="text-xl font-bold text-gray-800">{savageMessage}</p>
              <div className="animate-pulse text-blue-600 font-semibold">Welcome to the circus...</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="h-12 text-base border-gray-300"
                  required
                />
                <Input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="h-12 text-base border-gray-300"
                  required
                />
              </div>
              <Input
                type="text"
                name="email"
                placeholder="Email (we won't save it anyway)"
                value={formData.email}
                onChange={handleChange}
                className="h-12 text-base border-gray-300"
                required
              />
              <Input
                type="password"
                name="password"
                placeholder="New Password (write your secrets)"
                value={formData.password}
                onChange={handleChange}
                className="h-12 text-base border-gray-300"
                required
              />
              <p className="text-xs text-gray-600">
                By clicking Sign Up, you agree that this is all fake and you're here for the memes.
              </p>
              <Button
                type="submit"
                className="w-full h-12 text-lg font-bold"
                style={{ backgroundColor: '#42b72a', color: 'white' }}
              >
                Sign Up (For Nothing)
              </Button>
              <div className="text-center mt-4">
                <Link to="/login" className="text-blue-600 hover:underline">
                  Already have a fake account? Log in!
                </Link>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Register;