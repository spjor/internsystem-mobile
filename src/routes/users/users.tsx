import { Button, Flex, Paper, ScrollArea, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import UsersList from "src/features/users/components/users-list";

export default function Users() {
    const navigate = useNavigate();

    const navigateToCreateUser = () => navigate('/users/new');

    return (
        <> 
            <Title order={2} ta="center" mt="md" mb={10}>
                Frivillige
            </Title>

            <Title m={5} order={4}>
                Kontrollpanel
            </Title>   
            <Paper withBorder shadow="md" p={15} px={30} mb={30} radius="md" >  
                <Flex direction="row">
                    <Button ta="center" onClick={navigateToCreateUser}>
                        Legg til frivillig
                    </Button>
                </Flex>
            </Paper>
            
                
            <Title m={5} order={4}>
                Alle frivillige    
            </Title>  
            <Paper withBorder shadow="md" p={30} radius="md" >   
                <ScrollArea>
                    <UsersList />
                </ScrollArea>
            </Paper>
        </>
    );
}
