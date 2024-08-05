import { ActionIcon, ActionIconProps } from "@mantine/core"
import { IconTrash } from "@tabler/icons-react"

interface IconDeleteButtonProps extends ActionIconProps {
    onClick?: () => void
}

export default function IconDeleteButton({ ...other }: IconDeleteButtonProps) {
    return (
        <ActionIcon color="red" variant="subtle" {...other}>
            <IconTrash />
        </ActionIcon>
    ) 
}