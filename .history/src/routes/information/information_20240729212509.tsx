import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // Assuming you're using react-router
import { getPostById } from "src/features/posts/services/post-service";
import Post from "src/types/post";
import PageLayout from "src/components/layouts/info-page-layout";

const PostDetails = () => {
    const { id } = useParams<{ id: string }>();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const fetchedPost = await getPostById(Number(id));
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

    return (
        <PageLayout title={post?.title || "Post Details"}>
            <div>
                <h3>{post?.title}</h3>
                <p>{post?.text}</p>
            </div>
        </PageLayout>
    );
};

export default PostDetails;
