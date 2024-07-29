import { Paper, Title } from "@mantine/core";

interface DefaultPageLayoutProps {
    title: string
    children: React.ReactElement | React.ReactElement[]
}

export default function DefaultPageLayout({ title, children }: DefaultPageLayoutProps) {
    return (
        <> 
            <Title order={2} ta="center"  mb={0}>
                {title}
            </Title>
            <Paper p={30} radius="md">   
                {children}
            </Paper>    
        </>
    );
}