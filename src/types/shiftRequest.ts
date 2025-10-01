export default interface ShiftRequest {
    id: number;
    shiftId: number;
    userPhone: string;
    userName?: string;
    action: 'Join' | 'Leave';
    status: 'Pending' | 'Accepted' | 'Declined';
    eventName?: string;
    roleName?: string;
    fromDate: Date;
    toDate: Date;
}