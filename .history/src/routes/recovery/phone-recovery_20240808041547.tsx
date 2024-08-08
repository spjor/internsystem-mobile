import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { Center, Stack, Button, Container, Title, Alert, Text } from '@mantine/core';
import { recoverPhone } from 'src/features/users/services/user-service';

const PhoneRecovery = () => {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const token = params.get('token');

  useEffect(() => {
    const verifyPhone = async () => {
      try {
        const response = await recoverPhone(token!); // Ensure token is not null
        setPhone(response.data.phone);
        setMessage(response.data.message);
        setError('');
      } catch (err: any) {
        setError(err.response?.data?.message || "An error occurred");
        setMessage('');
      }
    };

    if (token) {
      verifyPhone();
    } else {
      setError("Invalid or missing token.");
    }
  }, [token]);

  return (
    <Container size="xs" style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Stack>
        <Title ta="center">Verify Phone</Title>

        {phone && (
          <Text ta="center" size="lg" fw={500}>
            Your phone number is: {phone}
          </Text>
        )}

        {message && <Alert color="green">{message}</Alert>}
        {error && <Alert color="red">{error}</Alert>}

        <Button
          onClick={() => window.location.href = "/login"}
          fullWidth
          mt="md"
          radius="md"
        >
          Go to Login
        </Button>
      </Stack>
    </Container>
  );
};

export default PhoneRecovery;
