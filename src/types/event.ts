import EventShift from "src/types/event-shift";

type Event = {
    id: number,
    name: string,
    description: string,
    type: string,
    hidden?: number,
    fromDate: Date,
    toDate: Date,
    shifts: EventShift[]
}

export default Event;