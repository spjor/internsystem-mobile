export interface Role {
    roleId: number;
    description: string;
    shiftRequirement: number;
    extraPoints?: number; 
    shiftWeight: number;
}

export interface RoleModalProps {
    opened: boolean;
    onClose: () => void;
    role: Role;
    onSave: (updatedRole: Role) => void;
  }
  

