export interface Role {
    roleId: number;
    description: string;
    shiftRequirement: number;
    extraPoints?: number; 
    shiftWeight: number;
}
