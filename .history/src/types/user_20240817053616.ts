import { EventAttendance } from "./eventAttendance";
import { Role } from "./role";

type User = {
    name: string,
    phone: string,
    email: string
    ssn: string // first 6 digits in social security number / birthdate
    priveledge: number,
    roles: Role[],
    lastLogin: Date,
    suspended:boolean,
    points:number,
    shiftsThisSemester: number,
    totalShifts: number,
    maxShiftRequirement: number,
    eventAttendances:EventAttendance[],
}

export default User;