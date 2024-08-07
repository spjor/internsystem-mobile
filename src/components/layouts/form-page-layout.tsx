import { Container, Divider, Paper, Stack, Title } from "@mantine/core";
import { Outlet } from "react-router-dom";

interface FormPageLayoutProps {
    title: string
    children: React.ReactElement
    width?: string | number
}

export default function FormPageLayout({ title, children, width = 460 }: FormPageLayoutProps) {
    return (
        <Container size={width}>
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