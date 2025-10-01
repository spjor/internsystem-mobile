import EventTemplateRole from "./eventTemplateRole";

type EventTemplate = {
    id: number;
    name: string;
    description?: string;
    defaultDurationHours?: number;
    requiredRoles: EventTemplateRole[];
    createdDate: Date;
}

export default EventTemplate;