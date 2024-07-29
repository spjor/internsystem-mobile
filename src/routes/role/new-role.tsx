import { useNavigate } from "react-router-dom";
import FormPageLayout from "src/components/layouts/form-page-layout";
import CreateRoleForm from "src/features/role/components/create-role-form.tsx";

export default function NewRole() {
    const navigate = useNavigate();

    const navigateToRole = () => navigate("/roles");

    return (
        <FormPageLayout title="Legg til rolle">
            <CreateRoleForm onSuccess={navigateToRole} />
        </FormPageLayout>
    );
}