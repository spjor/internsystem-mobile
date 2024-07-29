import { useNavigate } from "react-router-dom";
import FormPageLayout from "src/components/layouts/form-page-layout";
import CreateShiftForm from "src/features/shifts/components/create-shift-form";

export default function NewShift() {
    const navigate = useNavigate();

    const navigateToShift = () => navigate("/shifts");

    return (
        <FormPageLayout title="Legg til vakt">
            <CreateShiftForm onSuccess={navigateToShift} />
        </FormPageLayout>
    );
}