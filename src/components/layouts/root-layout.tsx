import { Paper } from "@mui/material";

interface RootLayoutProps {
    children: React.ReactElement
}

export default function RootLayout({ children }: RootLayoutProps) {
    return (
        <Paper className="background" style={{ height: "100vh" }}>
            {children}
        </Paper>
    );
}