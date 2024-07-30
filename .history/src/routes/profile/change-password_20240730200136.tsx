import React, { useContext, useState } from 'react';
import { Stack, PasswordInput, Button, Text, Fieldset } from '@mantine/core';
import { AuthContext } from 'src/lib/auth-provider';
import { verifyPassword, updateUserPassword } from 'src/features/users/services/user-service';

const ChangePassword: React.FC = () => {
    const { getUserId } = useContext(AuthContext);
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null); 

        
        if (newPassword !== confirmPassword) {
            setError("New password and confirmation do not match.");
            return;
        }

        try {
            const phone = getUserId(); 
    
            console.log(currentPassword);
            const isVerified = await verifyPassword(phone, currentPassword);
            console.log("Result?: " + isVerified);
            console.log("Current: " + currentPassword);
            if (!isVerified) {
                setError("Current password is incorrect.");
                return;
            }

      
            await updateUserPassword(phone, newPassword);
            alert("Password updated successfully.");
        } catch (err) {
            console.error("Error changing password:", err);
            setError("An error occurred while updating the password.");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
            <Stack>
                <Fieldset legend="Change Password" style={{ padding: '20px', borderRadius: '8px', border: '1px solid #ccc' }}>
                    <PasswordInput
                        label="Current Password"
                        placeholder="Enter your current password"
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.currentTarget.value)}
                    />
                    <PasswordInput
                        label="New Password"
                        placeholder="Enter a new password"
                        required
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.currentTarget.value)}
                    />
                    <PasswordInput
                        label="Confirm New Password"
                        placeholder="Confirm your new password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.currentTarget.value)}
                    />
                    {error && <Text color="red">{error}</Text>}
                </Fieldset>
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md" style={{ maxWidth: '400px', margin: 'auto' }}>
                Update Password
            </Button>
        </form>
    );
};

export default ChangePassword;
