import { Center, Container, Divider, Flex, Stack, Title } from "@mantine/core";
import { Outlet } from "react-router-dom";

interface DefaultPageLayoutProps {
    title?: string
    width?: string | number
    children?: React.ReactElement | React.ReactElement[]
}

export default function DefaultPageLayout({ title, width = "95vw", children }: DefaultPageLayoutProps) {
    return (
        <Container fluid>
            <Flex 
                direction="column" 
                w="100%" 
                mih="80vh"  
                align="center" 
                gap="sm"
            >
                <Flex direction="column" gap="sm">
                    <Title order={2} pt={16} ta="center" >
                        {title}
                    </Title>
                    <Center>
                        <Divider w="460" />
                    </Center>
                </Flex>
                
                <Stack
                    gap="sm" 
                    mih="60vh" 
                    w={width}
                >
                    {children ? <>{children}</> : <Outlet />}
                </Stack> 
            </Flex>  
        </Container>
    );
}