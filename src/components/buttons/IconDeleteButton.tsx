import { ActionIcon, ActionIconProps, Tooltip } from "@mantine/core"
import { IconTrash } from "@tabler/icons-react"

interface IconDeleteButtonProps extends ActionIconProps {
    onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

export default function IconDeleteButton({ onClick,...other }: IconDeleteButtonProps) {
    return (
        <Tooltip label="Slett" position="top">
            <ActionIcon color="red" variant="light" onClick={onClick} {...other}>
                <IconTrash />
            </ActionIcon>
        </Tooltip>
    ) 
}