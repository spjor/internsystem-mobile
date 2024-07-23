import { useNavigate } from "react-router-dom";
import FormPageLayout from "src/components/layouts/form-page-layout";
import CreateUserForm from "src/features/users/components/create-user-form";

export default function NewUser() {
    const navigate = useNavigate();
    
    const navigateToUsers = () => navigate("/users");

    return (
       <FormPageLayout title="Legg til frivillig">
            <CreateUserForm onSuccess={navigateToUsers} />
       </FormPageLayout>
    );
}