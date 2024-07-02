import api from "src/config/axios"

export default function Dashboard() {
    api.get('/user')
        .then((response) => console.log(response))
        .catch((error) => console.log(error));

    return <h2>Dashboard</h2>
}