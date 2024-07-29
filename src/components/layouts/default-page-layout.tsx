import { Flex, Paper, Title } from "@mantine/core";
import { Outlet } from "react-router-dom";

interface DefaultPageLayoutProps {
    title: string
    children?: React.ReactElement | React.ReactElement[]
}

export default function DefaultPageLayout({ title, children }: DefaultPageLayoutProps) {
    return (
        <> 
            <Title order={2} ta="center"  mb={0}>
                {title}
            </Title>
            <Paper p={30} radius="md">
                <Flex justify="space-around">
                    {children ? children : <Outlet />}
                </Flex>
            </Paper>    
        </>
    );
}