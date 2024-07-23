import { Container, Paper, Title } from "@mantine/core";

interface FormPageLayoutProps {
    title: string
    children: React.ReactElement
}

export default function DefaultPageLayout({ title, children }: FormPageLayoutProps) {
    return (
        <>
            <Title order={2} ta="center" >
                {title}
            </Title>
            <Container size={420} my={40}>
                <Paper withBorder shadow="md" p={30} radius="md" >   
                    {children}
                </Paper>    
            </Container>
        </>
    );
}