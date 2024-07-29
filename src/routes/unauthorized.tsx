import { Button, Container, Paper, Stack, Text, Title } from "@mantine/core";
import { useNavigate } from "react-router-dom";

export default function Unauthorized() {
    const navigate = useNavigate();

    const navigateHome = () => navigate("/");

    return (
        <Container>
            <Paper>
                <Stack p="lg" m="lg">
                    <Title>Beklager</Title>
                    <Text>Beklager, du har ikke tilgang til denne siden.</Text>
                    <Button size="lg" onClick={navigateHome}>Gå til hovedsiden</Button>
                </Stack>
                </Paper>
        </Container>
    )
}