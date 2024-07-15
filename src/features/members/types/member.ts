type Member = {
    firstName: string,
    lastName: string,
    phone: string,
    email: string,
    birthDate: Date,
    access: 'Ordinary' | 'Shift leader' | 'Admin',
    roles: string[]
    points: number
}

export default Member;