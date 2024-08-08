import api from "src/lib/api-client";
import Post from "src/types/post";
import { PostCategory } from "src/types/postCategory";

const ENDPOINT = '/post';

type CreatePostInput = {
    title: string,
    text: string,
    visibility: number,
    posterPhone: string,
    category:PostCategory
}

type PostCreated = {
    postId: number
}

export async function createPost(payload: CreatePostInput): Promise<PostCreated> {
    const { data } = await api.post(ENDPOINT, payload);

    return data;
}

type PostResponse = {
    id: number,
    text: string,
    title: string,
    date: string,
    visibility: number,
    category: PostCategory,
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
export async function getPostById(id: number): Promise<Post> {
    const { data } = await api.get(`${ENDPOINT}/${id}`);
    return transformPost(data);
}

export async function updatePost({ id, ...payload }: Post): Promise<Post> {
    const { data } = await api.put(`${ENDPOINT}/${id}`, payload);

    return transformPost(data);
}

export async function deletePost(id: number): Promise<void> {
    await api.delete(`${ENDPOINT}/${id}`);
}
export async function getPostsByCategory(category: PostCategory): Promise<Post[]> {
    const { data } = await api.get(`${ENDPOINT}/category/${category}`);
    
    return data.map((post: PostResponse) => transformPost(post));
}
