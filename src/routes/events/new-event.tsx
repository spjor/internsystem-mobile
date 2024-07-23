import { useNavigate } from "react-router-dom";
import FormPageLayout from "src/components/layouts/form-page-layout";
import CreateEventForm from "src/features/events/components/create-event-form";

export default function NewEvent() {
    const navigate = useNavigate();
    
    const navigateToEvents = (id: number) => navigate(`/events`);

    return (
        <>
            <FormPageLayout title="Legg til arrangement">
                <CreateEventForm onSuccess={navigateToEvents} />
            </FormPageLayout>
        </>
    );
}