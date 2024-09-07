import { ActionIcon, ActionIconProps, Tooltip } from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";

interface IconEditButtonProps extends ActionIconProps {
    onClick: () => void;
}

export default function IconEditButton({ onClick, ...other }: IconEditButtonProps) {
    return (
        <Tooltip label="Rediger" position="top">
            <ActionIcon onClick={onClick} {...other}>
                <IconEdit />
            </ActionIcon>
        </Tooltip>
    );
}
