import api from "src/lib/api-client";
import Post from "src/types/post";

const ENDPOINT = '/post';

type CreatePostInput = {
    title: string,
    text: string,
    visibility: number
    posterPhone: string
}

type PostCreated = {
    postId: number
}

export async function createPost(payload: CreatePostInput): Promise<PostCreated> {
    console.log(payload)
    const { data } = await api.post(ENDPOINT, payload);
    console.log(data);
    return data;
}

type PostResponse = {
    id: number,
    text: string,
    title: string,
    date: string,
    visibility: number
    poster: {
        phone: string,
        name: string
    }
}

function transformPost({ date, ...other }: PostResponse): Post {
    return {
        date: new Date(date),
        ...other
    }
}

export async function getAllPosts(): Promise<Post[]> {
    const { data } = await api.get(ENDPOINT);
    
    return data.map((post: PostResponse) => transformPost(post));
}
