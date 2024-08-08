import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostsByCategory } from "src/features/posts/services/post-service";
import Post from "src/types/post";
import PageLayout from "src/components/layouts/info-page-layout";
import PostEditor from "src/features/posts/components/post-editor";
import { PostCategory } from "src/types/postCategory";

const Retningslinjer = () => {
    const { id } = useParams<{ id: string }>();
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const fetchedPosts = await getPostsByCategory(PostCategory.Introduction);
                setPosts(fetchedPosts);
            } catch (err) {
                setError("Failed to fetch posts");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    const handleSave = () => {
        // handle save logic
    };

    return (
        <PageLayout title="Introduksjon/Retningslinjer">
            {posts.length > 0 ? (
                posts.map((post) => (
                    <PostEditor
                        key={post.id}
                        post={post}
                        allowEdit={true}
                        allowDelete={false}
                        onSave={handleSave}
                        onDelete={() => {}}
                    />
                ))
            ) : (
                <div>No posts available for this category.</div>
            )}
        </PageLayout>
    );
};

export default Retningslinjer;
