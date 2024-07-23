import { Container, Flex, Paper, ScrollArea } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import IconAddButton from "src/components/buttons/IconAddButton";
import DefaultPageLayout from "src/components/layouts/default-page-layout";
import UsersList from "src/features/users/components/users-list";

export default function Users() {
    const navigate = useNavigate();

    const navigateToCreateUser = () => navigate('/users/new');

    return (
        <> 
            <DefaultPageLayout title={"Frivillige"}>
                <Container>
                    <Flex direction="row" justify="end" align="center" mb="sm">
                        <IconAddButton onClick={navigateToCreateUser} />
                    </Flex>
                    <ScrollArea>
                        <UsersList />
                    </ScrollArea>
                </Container>
            </DefaultPageLayout>
        </>
    );
}
