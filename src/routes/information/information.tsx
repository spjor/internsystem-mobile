import { useParams, Link } from "react-router-dom";
import { Button } from "@mantine/core";
import PageLayout from "src/components/layouts/info-page-layout";
import PostEditor from "src/features/posts/components/post-editor";
import { PostCategory } from "src/types/postCategory";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";
import usePostsByCategory from "src/features/posts/hooks/use-post-by-category"; 

const Information = () => {
    const {} = useParams<{ id: string }>();
    const { getPriviledge } = useAuth();
    
    const { data: posts = [], isLoading: loading, isError } = usePostsByCategory(PostCategory.Info);
    
    const allowEdit = getPriviledge() >= Priviledge.SuperUser;
    const allowDelete = getPriviledge() >= Priviledge.SuperUser;

    if (loading) return <div>Loading...</div>;
    if (isError) return <div>Failed to fetch posts</div>;

    const handleSave = () => {
    };

    return (
        <PageLayout title="Informasjon">
            {getPriviledge() >= Priviledge.ShiftLeader && (
                <div style={{ marginBottom: '20px' }}>
                    <Button
                        component={Link}
                        to="/posts/new"
                        color="red"
                    >
                        Nytt innlegg
                    </Button>
                </div>
            )}
           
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
                <div>
                    <h2>Velkommen til informasjonssiden</h2>
                    <p>Velg en kategori fra menyen til høyre for å se relevant informasjon.</p>
                </div>
            )}
        </PageLayout>
    );
};

export default Information;