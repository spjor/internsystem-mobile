type Shift = {
    shiftId: number,
    id:number,
    eventId:number,
    eventName:string,
    role:number,
    roleName:string,
    userPhone:string | null,
    fromDate:Date,
    toDate:Date
}

export default Shift;