import { Input, InputProps } from "@mantine/core";

interface DateInputProps extends InputProps {
    label: string
}

// TODO Gots to be changes because this isnt good UX at all
export default function DateInput({ label, ...other }: DateInputProps) {

    return (
        <Input.Wrapper label={label}>
            <Input {...other} />
            <Input {...other} />
            <Input {...other} />
         </Input.Wrapper>
    );
}