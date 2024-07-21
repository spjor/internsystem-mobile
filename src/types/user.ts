
type User = {
    name: string,
    phone: string,
    email?: string
    SSN?: string // first 6 digits in social security number / birthdate
    priveledge?: number
}

export default User;