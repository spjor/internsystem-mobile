import { useUncontrolled } from "@mantine/hooks";
import useUsers from "../hooks/use-users";
import { Select } from "@mantine/core";
import User from "src/types/user";

interface UserSelectProps {
    label: string,
    searchable?: boolean,
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    filter?: (value: User) => boolean;
}

export default function UserSelect({ label, searchable, value, defaultValue, onChange, filter = () => true }: UserSelectProps) {
    const [_value, handleChange] = useUncontrolled({
      value,
      defaultValue,
      finalValue: "",
      onChange,
    });

    const { data } = useUsers();
    
    const users = data?.filter(filter).map((user) => ({ 
        value: user.phone,
        label: user.name,
    }));

    return (
        <Select
            label={label}
            data={users}
            searchable={searchable}
            value={_value}
            onChange={(val) => val && handleChange(val)}
        />
    );
  }