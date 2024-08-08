import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostById, getPostsByCategory } from "src/features/posts/services/post-service";
import Post from "src/types/post";
import PageLayout from "src/components/layouts/info-page-layout";
import PostEditor from "src/features/posts/components/post-editor";

const GenerellInfo = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const fetchedPost = await getPostsByCategory(1);
                setPost(fetchedPost);
            } catch (err) {
                setError("Failed to fetch post");
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    const handleSave = () => {
   
    };

    return (
        <PageLayout title="Generell Info">
            {post && (
                <PostEditor
                    post={post}
                    allowEdit={true}
                    allowDelete={false}
                    onSave={handleSave}
                    onDelete={() => {}} 
                />
            )}
        </PageLayout>
    );
};

export default GenerellInfo;
