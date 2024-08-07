import { Select } from "@mantine/core";
import { useUncontrolled } from "@mantine/hooks";

interface PriviledgeSelectProps {
    label: string,
    value?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
}

export default function PriviledgeSelect({ label, value, defaultValue, onChange, }: PriviledgeSelectProps) {
    const [_value, handleChange] = useUncontrolled<number>({
      value,
      defaultValue,
      finalValue: 1,
      onChange,
    });

    const priviledges = [
        {
            label: 'Ordinær',
            value: '1'
        }, {
            label: 'Ansvarsvakt',
            value: '2'
        }, {
            label: 'Superbruker',
            value: '3'
        }
    ]
  
    return (
        <Select
            label={label}
            data={priviledges}
            value={_value.toString()}
            onChange={(valueString) => handleChange(Number(valueString))}
        />
    );
  }