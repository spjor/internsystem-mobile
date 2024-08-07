import { ScrollArea } from "@mantine/core";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import ShiftsList from "src/features/shifts/components/shift-list";

export default function ViewShifts() {
    return (
        <DefaultPageLayout title={"Shifts"} width={1000}>
            <ScrollArea h="70vh" type="auto">
                <ShiftsList />
            </ScrollArea>
        </DefaultPageLayout>
    );
}
