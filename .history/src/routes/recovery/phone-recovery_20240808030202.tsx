import React, { useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const PhoneRecovery: React.FC = () => {
  const [message, setMessage] = useState('');
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const token = params.get('token');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post('/user/recover-phone', {
        token
      });
      setMessage(response.data.message);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        setMessage(error.response?.data.message || "An error occurred");
      } else {
        setMessage("An unexpected error occurred");
      }
    }
  };

  return (
    <div>
      <h2>Recover Phone</h2>
      <form onSubmit={handleSubmit}>
        <button type="submit">Recover Phone</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default PhoneRecovery;
