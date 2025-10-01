import { useNavigate } from "react-router-dom";
import FormPageLayout from "src/components/layouts/form-page-layout";
import EventTemplateForm from "src/features/eventTemplate/components/event-template-create";
import useRoles from "src/features/roles/hooks/use-roles";

export default function NewEventTemplate() {
    const navigate = useNavigate();
    const { data: rolesData, isLoading, error } = useRoles();
    
    
    const handleSuccess = () => {
        navigate("/event-templates"); 
    };

    if (isLoading) {
        return (
            <FormPageLayout title="Legg til ny mal">
                <div>Loading roles...</div>
            </FormPageLayout>
        );
    }

    if (error) {
        return (
            <FormPageLayout title="Legg til ny mal">
                <div>Error loading roles: {error.message}</div>
            </FormPageLayout>
        );
    }

    return (
        <FormPageLayout title="Legg til ny mal">
            <EventTemplateForm
                eventTemplate={null}
                availableRoles={rolesData || []}
                onSuccess={handleSuccess}
                isCreating={true}
            />
        </FormPageLayout>
    );
}