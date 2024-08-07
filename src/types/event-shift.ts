type EventShift = {
    id?: number, 
    roleId: number, 
    from: Date, 
    to: Date, 
    amount: number 
    users: { name: string, phone: string }
}

export default EventShift;