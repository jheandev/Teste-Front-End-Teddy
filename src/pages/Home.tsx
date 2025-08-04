import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const Home: React.FC = () => {
  const [userName, setUserName] = useState('');
  const navigate = useNavigate();

  const handleEnter = () => {
    if (userName.trim()) {
      navigate('/customers');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEnter();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome</h1>
          <p className="text-gray-600">Enter your name to access the customer management system</p>
        </div>
        
        <div onKeyPress={handleKeyPress}>
          <Input
            label="Your Name"
            value={userName}
            onChange={setUserName}
            placeholder="Enter your name"
            required
          />
          
          <Button
            onClick={handleEnter}
            disabled={!userName.trim()}
            className="w-full mt-4"
          >
            Enter Application
          </Button>
        </div>
      </div>
    </div>
  );
};