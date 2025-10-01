import { useParams } from "react-router-dom";
import PageLayout from "src/components/layouts/info-page-layout";
import PostEditor from "src/features/posts/components/post-editor";
import { PostCategory } from "src/types/postCategory";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";
import usePostsByCategory from "src/features/posts/hooks/use-post-by-category"; 

const Retningslinjer = () => {
    const {} = useParams<{ id: string }>();
    const { getPriviledge } = useAuth();
    

    const { data: posts = [], isLoading: loading, isError } = usePostsByCategory(PostCategory.Introduction);
    
    const allowEdit = getPriviledge() >= Priviledge.SuperUser;
    const allowDelete = getPriviledge() >= Priviledge.SuperUser;

    if (loading) return <div>Loading...</div>;
    if (isError) return <div>Failed to fetch posts</div>;

    const handleSave = () => {
    };

    return (
        <PageLayout title="Introduksjon/Retningslinjer">
            {posts.length > 0 ? (
                posts.map((post) => (
                    <PostEditor
                        key={post.id}
                        post={post}
                        allowEdit={allowEdit}
                        allowDelete={allowDelete}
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