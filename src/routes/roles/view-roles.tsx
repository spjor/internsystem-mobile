import { ScrollArea } from "@mantine/core";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import RolesList from "src/features/roles/components/role-list";

export default function ViewRoles() {
    return (
        <DefaultPageLayout title={"Roller"} width={1000}>
            <ScrollArea h="70vh" type="auto">
                <RolesList />
            </ScrollArea>
        </DefaultPageLayout>
    );
}
