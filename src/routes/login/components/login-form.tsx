import { Button, TextField } from "@mui/material"
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import useAuth from "src/hooks/use-auth";

interface LoginFormProps {
    onSuccess: () => void
}

type LoginFormValues = {
    phone: string
    password: string
  }

export default function LoginForm({ onSuccess }: LoginFormProps) {
    const navigate = useNavigate();
    const { isAuthenticated, login } = useAuth();
    const { register, handleSubmit } = useForm<LoginFormValues>();
    
    if(isAuthenticated()) {
        navigate("/login");
    }

    const onSubmit = (data: LoginFormValues) => login(data.phone, data.password).then(onSuccess);

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
                {...register("phone")}
                variant="outlined"
                margin="normal"
                required
                fullWidth
                label="Telefon"
                autoComplete="tel-national"
                autoFocus
            />
            <TextField
                {...register("password")}
                variant="outlined"
                margin="normal"
                required
                fullWidth
                name="password"
                label="Passord"
                type="password"
                autoComplete="current-password"
            />
            <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
            >
                Logg inn
            </Button>
        </form>
    );
}
