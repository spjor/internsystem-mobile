import DefaultPageLayout from "src/components/layouts/default-page-layout";
import PostEditor from "src/features/posts/components/post-editor";

export default function Information() {

    return (
        <DefaultPageLayout title="Informasjon">
             <PostEditor post={{
                id: 0,
                title: "",
                text: "Infomockdata",
                date: new Date(),
                visibility: 0,
                poster: {
                    phone: "",
                    name: ""
                }
            }} />
        </DefaultPageLayout>
           
    )
}