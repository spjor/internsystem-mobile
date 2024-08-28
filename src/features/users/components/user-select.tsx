import { useUncontrolled } from "@mantine/hooks";
import useUsers from "../hooks/use-users";
import { Select } from "@mantine/core";
import User from "src/types/user";

interface UserSelectProps {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string | null) => void;
    filter?: (value: User) => boolean;
    label?: string,
    searchable?: boolean,
    clearable?: boolean
}

export default function UserSelect({ value, defaultValue, onChange, filter = () => true, ...other }: UserSelectProps) {
    const [_value, handleChange] = useUncontrolled<string | null>({
      value,
      defaultValue,
      finalValue: undefined,
      onChange,
    });

    const { data } = useUsers();
    
    const users = data?.filter(filter).map((user) => ({ 
        value: user.phone,
        label: user.name,
    }));

    return (
        <Select
            data={users}
            value={_value}
            onChange={(val) => handleChange(val)}
            {...other}
        />
    );
  }