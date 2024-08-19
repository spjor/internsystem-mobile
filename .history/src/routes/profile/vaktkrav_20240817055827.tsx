import { Stack, Text, Progress, Card } from "@mantine/core";

type VaktkravProps = {
    totalShifts: number;
    shiftsThisSemester: number;
    maxShiftRequirement: number;
};

export default function Vaktkrav({ totalShifts, shiftsThisSemester, maxShiftRequirement }: VaktkravProps) {
    const shiftsNeeded = maxShiftRequirement - shiftsThisSemester;
    const progress = (shiftsThisSemester / maxShiftRequirement) * 100;

    return (
        <Card withBorder radius="md" mt="xl" shadow="sm">
            <Stack spacing="xs" px="md" py="sm">
                <Text size="sm"><strong>Antall vakter tidligere semestre:</strong> {totalShifts - shiftsThisSemester}</Text>
                <Text size="sm"><strong>Antall vakter dette semester:</strong> <span style={{ color: shiftsThisSemester < maxShiftRequirement ? 'red' : 'black' }}>{shiftsThisSemester}</span></Text>
                <Text size="sm"><strong>Minimumskrav dette semester:</strong> {maxShiftRequirement}</Text>
                <Progress value={progress} color={shiftsNeeded > 0 ? 'red' : 'green'} size="lg" mt="sm" />
                <Text size="sm"><strong>Du mangler {shiftsNeeded > 0 ? shiftsNeeded : 0} vakter dette semesteret.</strong></Text>
            </Stack>
        </Card>
    );
}
