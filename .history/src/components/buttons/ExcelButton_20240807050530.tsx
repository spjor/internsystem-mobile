import { ActionIcon, Tooltip } from '@mantine/core';
import { IconFileSpreadsheet } from '@tabler/icons-react';

interface ExcelButtonProps {
    onClick: () => void;
}

export default function ExcelButton({ onClick }: ExcelButtonProps) {
    return (
        <Tooltip label="Download as Excel" position="top">
            <ActionIcon variant="filled" color="green" onClick={onClick}>
                <IconFileSpreadsheet size={24} />
            </ActionIcon>
        </Tooltip>
    );
}
