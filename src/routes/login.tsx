import { Navigate, useNavigate } from "react-router-dom";
import logo_burgundy from 'src/images/logo/kronbar_burgundy_no_name_150.png';
import { Box, Container, Paper, Typography} from "@mui/material";
import LoginForm from "../features/auth/components/login-form";
import useAuth from "src/hooks/use-auth";

export default function Login() {
    const auth = useAuth();
    const navigate = useNavigate();

    if(auth.isAuthenticated()) {
        return <Navigate to="/" />;
    }
    
    const onSuccess = () => navigate('/');

    return (
        <Container maxWidth="xs">
            <Paper sx={{
                padding: 4,
                marginTop: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}>
                <img src={logo_burgundy} height='70px' alt="" />
                <Box m={0.5} />
                <Typography component="h1" variant="h5" sx={{
                    marginTop: 5,
                    marginBottom: 5
                }}>
                    Logg inn
                </Typography>
                <LoginForm onSuccess={onSuccess} />
            </Paper>
        </Container>
    );
}

