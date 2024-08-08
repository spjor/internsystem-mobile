import { PostCategory } from "./postCategory";

type Post = {
    id: number,
    title: string,
    text: string,
    date: Date,
    visibility: number,
    category: PostCategory,
    poster: {
        phone: string,
        name: string,
    }
}

export default Post;