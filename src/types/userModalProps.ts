import User from "./user";

export interface UserModalProps {
    opened: boolean;
    onClose: () => void;
    user: User;
    onSave: () => void;
  }