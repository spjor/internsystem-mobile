import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostById } from "src/features/posts/services/post-service";
import Post from "src/types/post";
import PageLayout from "src/components/layouts/info-page-layout";
import PostEditor from "src/features/posts/components/post-editor";

const GenerellInfo = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [editable, setEditable] = useState(false);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const fetchedPost = await getPostById(22);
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
        setEditable(false);
        // Optionally refetch the post to ensure it's updated
        // fetchPost();
    };

    return (
        <PageLayout title="Generell Info">
            <div>
                <h3>{post?.title}</h3>
                <p>{post?.text}</p>
                {post && (
                    <PostEditor
                        post={post}
                        allowEdit={true}
                        allowDelete={false}
                        onSave={handleSave}
                        onDelete={() => {}}
                    />
                )}
            </div>
        </PageLayout>
    );
};

export default GenerellInfo;
