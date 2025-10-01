import { Center, Container, Divider, Flex, Stack, Title } from "@mantine/core";
import { Outlet } from "react-router-dom";

interface DefaultPageLayoutProps {
    title?: string
    width?: string | number
    children?: React.ReactElement | React.ReactElement[]
}

export default function DefaultPageLayout({ title, width = "100%", children }: DefaultPageLayoutProps) {
    return (
        <Container fluid style={{ maxWidth: '100vw', overflowX: 'hidden' }} px="xs">
            <Flex
                direction="column"
                w="100%"
                mih="80vh"  
                align="center"
                gap="sm"
            >
                <Flex direction="column" gap="sm" w="100%">
                    <Title order={2} pt={16} ta="center">
                        {title}
                    </Title>
                    <Center>
                        <Divider w="min(460px, 90vw)" />
                    </Center>
                </Flex>
               
                <Stack
                    gap="sm"
                    mih="60vh"
                    w="100%"
                    style={{ maxWidth: typeof width === 'string' && width.includes('vw') ? width : width }}
                >
                    {children ? <>{children}</> : <Outlet />}
                </Stack>
            </Flex>  
        </Container>
    );
}