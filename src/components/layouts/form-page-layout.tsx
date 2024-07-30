import { Container, Divider, Paper, Stack, Title } from "@mantine/core";
import { Outlet } from "react-router-dom";

interface FormPageLayoutProps {
    title: string
    children: React.ReactElement
}

export default function FormPageLayout({ title, children }: FormPageLayoutProps) {
    return (
        <Container size={460}>
            <Paper p={24} radius="lg" > 
                <Stack>
                    <Title order={2} ta="center" >
                        {title}
                    </Title>  
                    <Divider />
                    {children ? children : <Outlet />}
                </Stack>
            </Paper>    
        </Container>
    );
}