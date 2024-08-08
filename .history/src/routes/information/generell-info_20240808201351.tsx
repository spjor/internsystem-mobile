import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostsByCategory } from "src/features/posts/services/post-service";
import Post from "src/types/post";
import PageLayout from "src/components/layouts/info-page-layout";
import PostEditor from "src/features/posts/components/post-editor";
import { PostCategory } from "src/types/postCategory"; // Import the PostCategory enum

const GenerellInfo = () => {
    const { id } = useParams<{ id: string }>();
    const [posts, setPosts] = useState<Post[]>([]); // Changed to an array of posts
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const fetchedPosts = await getPostsByCategory(PostCategory.GeneralInfo);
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
        // Handle save functionality if needed
    };

    return (
        <PageLayout title="Generell Info">
            {posts.map((post) => (
                <PostEditor
                    key={post.id} // Ensure unique key for each post
                    post={post}
                    allowEdit={true}
                    allowDelete={false}
                    onSave={handleSave}
                    onDelete={() => {}} 
                />
            ))}
        </PageLayout>
    );
};

export default GenerellInfo;
