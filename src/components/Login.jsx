import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { getRandomSavageMessage } from '../mock';
import { toast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSavage, setShowSavage] = useState(false);
  const [savageMessage, setSavageMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = getRandomSavageMessage();
    setSavageMessage(message);
    setShowSavage(true);
    
    setTimeout(() => {
      const userData = {
        name: email.split('@')[0] || 'FakeUser',
        email: email,
        avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
      };
      onLogin(userData);
    }, 2500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#f0f2f5' }}>
      <Toaster />
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center gap-8">
        {/* Left side - Branding */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-6xl font-bold mb-4" style={{ color: '#1877f2' }}>
            fakebook
          </h1>
          <p className="text-2xl" style={{ color: '#1c1e21' }}>
            Connect with fake friends and fake family on Fakebook. Everything's fake, but the laughs are real!
          </p>
        </div>

        {/* Right side - Login form */}
        <div className="flex-1 w-full max-w-md">
          <Card className="p-8 shadow-lg border-0 rounded-lg">
            {showSavage ? (
              <div className="text-center space-y-4 py-8">
                <div className="text-6xl mb-4">😂</div>
                <p className="text-xl font-bold text-gray-800">{savageMessage}</p>
                <div className="animate-pulse text-blue-600 font-semibold">Redirecting to Fakebook...</div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  type="text"
                  placeholder="Email or Phone (doesn't matter, it's fake)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 text-base border-gray-300"
                  required
                />
                <Input
                  type="password"
                  placeholder="Password (type anything lol)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 text-base border-gray-300"
                  required
                />
                <Button
                  type="submit"
                  className="w-full h-12 text-lg font-bold"
                  style={{ backgroundColor: '#1877f2', color: 'white' }}
                >
                  Log In (To Nowhere)
                </Button>
                <div className="text-center">
                  <a href="#" className="text-blue-600 hover:underline text-sm">
                    Forgot your fake password?
                  </a>
                </div>
                <hr className="my-4" />
                <div className="text-center">
                  <Link to="/register">
                    <Button
                      type="button"
                      className="h-12 px-6 font-bold"
                      style={{ backgroundColor: '#42b72a', color: 'white' }}
                    >
                      Create New Fake Account
                    </Button>
                  </Link>
                </div>
              </form>
            )}
          </Card>
          <div className="text-center mt-6 text-sm text-gray-600">
            <p>⚠️ Warning: This is a parody. Nothing here is real. But you knew that, right?</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;