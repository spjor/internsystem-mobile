
import api from "src/lib/api-client";

export default function Information() {
    api.get('/user').then(res => console.log(res)).catch(err => console.log(err));

    return (
        <>
            <p>du får isje vite noe</p>
        </>
    );
}