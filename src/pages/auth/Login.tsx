
import LoginForm from "./LoginForm";

export default function Login() {
    const navigate = () => {};

    return (
        <>
            <h2>Login</h2>
            <LoginForm onSuccess={navigate} />
        </> 
    );
}

