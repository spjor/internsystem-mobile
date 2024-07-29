import { Center, Loader } from "@mantine/core";
import useUsers from "../hooks/use-users";
import Table from "react-bootstrap/Table";
import "bootstrap/dist/css/bootstrap.min.css"






export default function UsersList() {
    const { data, isLoading, isError, error } = useUsers();

    if (isLoading) {
        return <Center w="100%" h="100%"><Loader /></Center>;
    }

    if (isError) {
        return <p>Unexpected error: {error.message}</p>
    }

    if (!data || data.length === 0) {
        return <p>Ingen her om sommeren</p>;
    }

   // const items = data ? data.map((user) => <UsersListItem key={user.phone} {...user} />) : <p>ingen her om sommeren</p>;

    return (
        <Table striped bordered hover>
            <thead>
            <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>SSN</th>
                <th>Privilege</th>
            </tr>
            </thead>
            <tbody>
            {data.map((user) => (
                <tr key={user.phone}>
                    <td>{user.name}</td>
                    <td>{user.phone}</td>
                    <td>{user.email}</td>
                    <td>{user.ssn}</td>
                    <td>{user.priviledge}</td>
                </tr>
            ))}
            </tbody>
        </Table>
    )
}