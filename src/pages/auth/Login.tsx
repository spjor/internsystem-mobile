
import api from "src/config/axios";
import LoginForm from "src/pages/auth/LoginForm";

export default function Login() {
    const navigate = () => {
        api.get('/users')
            .then((response) => console.log(response))
            .catch((error) => console.log(error));
    };

    return (
        <>
            <h2>Login</h2>
            <LoginForm onSuccess={navigate} />
        </> 
    );
}

