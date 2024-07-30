import { Center, Divider, Flex, Paper, Stack, Title } from "@mantine/core";
import { Outlet } from "react-router-dom";

interface DefaultPageLayoutProps {
    title?: string
    width?: string | number
    children?: React.ReactElement | React.ReactElement[]
}

export default function DefaultPageLayout({ title, width = "100vw", children }: DefaultPageLayoutProps) {
    return (
        <> 
            <Stack>
                <Title order={2} pt={24} ta="center" >
                    {title}
                </Title>
                <Center>
                    <Divider w="460" />
                </Center>
            
                <Center>
                    <Paper w={width} px={60}>
                        <Flex direction="column" justify="space-around" gap="sm">
                            {children ? <>{children}</> : <Outlet />}
                        </Flex>
                    </Paper>    
                </Center>
            </Stack>
        </>
    );
}