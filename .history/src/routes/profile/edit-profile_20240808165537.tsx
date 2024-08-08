import React, { useState } from 'react';
import { Stack, TextInput, Button, Text, Fieldset } from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import 'react-datepicker/dist/react-datepicker.css';
import { updateUserEmail, updateUserPhone, updateUserBirthday } from 'src/features/users/services/user-service';
import { formatToSSNDate } from 'src/util/date-format';
import useAuth from 'src/hooks/use-auth';

const EditProfile: React.FC = () => {
    const { getUserId } = useAuth();
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [birthday, setBirthday] = useState<Date | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleDateChange = (date: Date | null) => {
        setBirthday(date);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError(null);
        setSuccess(null);
        const userId = getUserId();

        try {
            if (email) {
                await updateUserEmail(userId, email);
                setSuccess("Email updated successfully.");
            }
            if (phone) {
                await updateUserPhone(userId, phone);
                setSuccess("Phone updated successfully.");
            }
            if (birthday) {
                const formattedBirthday = formatToSSNDate(birthday);
                await updateUserBirthday(userId, formattedBirthday);
                setSuccess("Birthday updated successfully.");
            }
        } catch (err) {
            console.error("Error updating profile:", err);
            setError("An error occurred while updating the profile.");
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
            <Stack>
                <Fieldset legend="Edit Personal Information" style={{ padding: '20px', borderRadius: '8px', border: '1px solid #ccc' }}>
                    <TextInput
                        label="Email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(event) => setEmail(event.currentTarget.value)}
                    />
                    <TextInput
                        label="Phone"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={(event) => setPhone(event.currentTarget.value)}
                    />
                    <Text>Birthday</Text>
                    <DatePicker
                      
                        value={birthday}
                        onChange={handleDateChange}
                        maxDate={new Date()}
                        aria-placeholder='Select your birthday'
                        slotProps = {{
                            textField:{
                                helperText: 'YYYY/MM/DD'
                            }
                        }}
                        aria-label="Birthday"            
                    />
                    {error && <Text color="red">{error}</Text>}
                    {success && <Text color="green">{success}</Text>}
                </Fieldset>
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md" style={{ maxWidth: '400px', margin: 'auto' }}>
                Save Changes
            </Button>
        </form>
    );
};

export default EditProfile;
