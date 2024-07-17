import api from "src/lib/api-client";
import CreateMemberRequest from "../types/create-member-request";

/* API call to create a user and returns phone */
async function createMember(request: CreateMemberRequest): Promise<string> {
    const response = await api.post('/user', request);

    return response.data.phone;
}

export default function useRegisterMember() {
    return { createMember };
}