export interface Role {
    RoleId: number;
    Description: string;
    ShiftRequirement: number;
    ExtraPoints?: number; // Optional
    ShiftWeight: number;
}
