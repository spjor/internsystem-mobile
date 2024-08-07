import { useNavigate } from "react-router-dom";
import FormPageLayout from "src/components/layouts/form-page-layout";
import CreatePostForm from "src/features/posts/components/create-post-form";

export default function NewPost() {
    const navigate = useNavigate();
    
    const navigateToPosts = () => navigate("/posts");

    return (
       <FormPageLayout title="Nytt innlegg" width="600">
            <CreatePostForm onSuccess={navigateToPosts} />
       </FormPageLayout>
    );
}