import { useNavigate } from "react-router-dom";
import LoginForm from "src/pages/login/components/LoginForm";

export default function Login() {
    const navigate = useNavigate();

    return (
        <>
            <h2>Login</h2>
            <LoginForm onSuccess={() => navigate('/dashboard')} />
        </> 
    );
}

