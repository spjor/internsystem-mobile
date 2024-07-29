import { ActionIcon } from "@mantine/core"
import { IconTrash } from "@tabler/icons-react"

interface IconDeleteButtonProps {
    onClick?: () => void
}

export default function IconDeleteButton({ onClick }: IconDeleteButtonProps) {
    return (
        <ActionIcon color="red" size="lg" onClick={onClick}>
            <IconTrash />
        </ActionIcon>
    ) 
}