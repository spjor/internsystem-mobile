import { ActionIcon } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";

interface IconAddButtonProps {
    onClick: () => void
}

export default function IconAddButton({ onClick }: IconAddButtonProps) {
    return (
        <ActionIcon variant="light" size="lg" onClick={onClick}>
            <IconPlus />
        </ActionIcon>
    );
}