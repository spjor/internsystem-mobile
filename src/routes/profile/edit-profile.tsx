import React, { useState } from 'react';
import { Stack, TextInput, Button, Text, Fieldset } from '@mantine/core';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const EditProfile: React.FC = () => {
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [birthday, setBirthday] = useState<Date | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleDateChange = (date: Date | null) => {
        setBirthday(date);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: 'auto' }}>
            <Stack>
                <Fieldset legend="Edit Personal Information" style={{ padding: '20px', borderRadius: '8px', border: '1px solid #ccc' }}>
                    <TextInput
                        label="Email"
                        placeholder="Enter your email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.currentTarget.value)}
                    />
                    <TextInput
                        label="Phone"
                        placeholder="Enter your phone number"
                        required
                        value={phone}
                        onChange={(event) => setPhone(event.currentTarget.value)}
                    />
                    <Text>Birthday</Text>
                    <DatePicker
                        selected={birthday}
                        onChange={handleDateChange}
                        maxDate={new Date()} 
                        dateFormat="yyyy/MM/dd"
                        placeholderText="Select your birthday"
                        isClearable
                        
                    />
                    {error && <Text color="red">{error}</Text>}
                </Fieldset>
            </Stack>

            <Button type="submit" fullWidth mt="md" radius="md" style={{ maxWidth: '400px', margin: 'auto' }}>
                Save Changes
            </Button>
        </form>
    );
};

export default EditProfile;
