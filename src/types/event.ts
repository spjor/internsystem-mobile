type Event = {
    id: number,
    name: string,
    description: string | "",
    createdDate: Date,
    creator: string,
    eventType: number,
    eventTypeDetails: {
        id: number,
        approveFirst: boolean,
        hiddenPublick: number,
        hiddenShift: number,
        intern: number,
        name: string,
    }
    fromDate: Date,
    toDate: Date,
    hidden: number,
    eventAttendances: {
        eventId: number,
        userPhone: string,
        userName: string,
        roleDescription: string,
    }[]
}

export default Event;