type Post = {
    id: number,
    title: string,
    text: string,
    date: Date,
    visibility: number
    poster: {
        phone: string,
        name: string,
    }
}

export default Post;