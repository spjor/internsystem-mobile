import api from "src/lib/api-client";
import Member from "src/types/member";

/* API call to get all users */
async function getMembers(): Promise<Member[]> {
    const response = await api.get('/user');

    return response.data;
}

export default function useMembers() {
    return { getMembers };
}