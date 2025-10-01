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
        hiddenPublic: boolean,
        hiddenShift: boolean,
        intern: boolean,
        name: string,
    }
    fromDate: Date,
    toDate: Date,
    eventTemplateId?: number, 
    eventTemplateDetails?: {  
        id: number,
        name: string,
        description?: string,
        defaultDurationHours?: number,
        createdDate: Date,
        requiredRoles?: {
            id: number,
            eventTemplateId: number,
            roleId: number,
            requiredCount: number,
            roleName?: string,
            roleDescription?: string,
        }[]
    },
    eventAttendances: {
        eventId: number,
        userPhone: string,
        userName: string,
        roleDescription: string,
    }[]
}
export default Event;