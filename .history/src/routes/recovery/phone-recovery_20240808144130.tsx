import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, Stack, Button, Title, Alert, TextInput } from '@mantine/core';
import { resetPassword } from 'src/features/users/services/user-service';
import { useForm } from "@mantine/form";

const ResetPassword = () => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const token = params.get('token');

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: {
        newPassword: '',
    },
  });

  const handleSubmit = async (data: typeof form.values) => {
    try {
      await resetPassword(token!, data.newPassword);
      setMessage('Password has been reset successfully');
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || "An error occurred");
      setMessage('');
    }
  };

  useEffect(() => {
    if (!token) {
      setError("Invalid or missing token.");
    }
  }, [token]);

  return (
    <Container size="xs" style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Stack>
        <Title ta="center">Reset Password</Title>

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <TextInput
              required
              label="New Password"
              type="password"
              placeholder="Enter your new password"
              key={form.key('newPassword')}
              {...form.getInputProps('newPassword')}
            />
            <Button type="submit" fullWidth mt="md" radius="md">Reset Password</Button>
          </Stack>
        </form>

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

export default ResetPassword;
