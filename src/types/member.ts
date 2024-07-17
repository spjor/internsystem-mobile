import Role from "./role";

type Member = {
    Phone: string,
    Name: string,
    Hash: string,
    Salt: string
    Roles: Role[],
    Email: string
}

export default Member;