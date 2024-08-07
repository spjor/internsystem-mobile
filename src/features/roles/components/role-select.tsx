import { Select } from "@mantine/core";
import { useUncontrolled } from "@mantine/hooks";
import useRoles from "src/features/roles/hooks/use-roles";

interface RoleSelectProps {
    label: string,
    searchable?: boolean,
    value?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
}

export default function RoleSelect({ label, searchable, value, defaultValue, onChange, }: RoleSelectProps) {
    const [_value, handleChange] = useUncontrolled<number>({
      value,
      defaultValue,
      finalValue: 1,
      onChange,
    });

    const { data } = useRoles();
    const roles = data?.map((role) => ({ 
        value: role.roleId.toString(), 
        label: role.description 
    }));

    return (
        <Select
            label={label}
            data={roles}
            searchable={searchable}
            value={_value.toString()}
            onChange={(valueString) => handleChange(Number(valueString))}
        />
    );
  }