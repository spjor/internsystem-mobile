import { Group, Text, UnstyledButton } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import KronbarLogo from "./kronbar-logo";

interface KronbarLogoLinkProps {
    size: string | number,
}    

export default function KronbarLogoLink({ size }: KronbarLogoLinkProps) {
    const navigate = useNavigate();

    const navToIndex = () => navigate("/");

    return (
        <UnstyledButton onClick={navToIndex} renderRoot={(props) => 
            <Group wrap="no-wrap" {...props} >
                <KronbarLogo size={size} />
                <Text 
                    variant="gradient"
                    gradient={{ from: 'rgba(43, 0, 0, 0.9)', to: 'rgba(156, 34, 34, 1)', deg: 150 }}
                    size="lg" 
                    fw={500}
                >
                        Kronbar Intern
                </Text>
            </Group>
        } />
    )
}