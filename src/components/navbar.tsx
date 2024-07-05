
import { AppBar, Box, Button, Container, IconButton, Toolbar, Typography } from "@mui/material";
import logo_burgundy from 'src/images/logo/kronbar_burgundy_no_name_150.png';
import { useNavigate } from "react-router-dom";
import useAuth from "src/hooks/use-auth";

export default function Navbar() {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const pages = ['Informasjon', 'Arrangementer', 'Frivillige'];

    const handleMenuItemClick = (e: React.MouseEvent<HTMLElement>) => {
        switch(e.currentTarget.id) {
            case 'Informasjon': navigate('/information'); break;
            case 'Arrangementer': navigate('/events'); break;
            case 'Frivillige': navigate('/volunteers'); break;
        }
    }

    return (
        <AppBar position="static">
            <Container maxWidth="xl">
                <Toolbar disableGutters>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        onClick={() => navigate('/')}
                        sx={{ mr: 2 }}
                    >
                        <img src={logo_burgundy} height='40px' alt="" />
                    </IconButton>
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        onClick={() => navigate('/')}
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            letterSpacing: '.3rem',
                            color: 'inherit',
                            textDecoration: 'none',
                        }}
                    >
                        KRONBAR
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {pages.map((page) => (
                            <Button
                                key={page}
                                id={page}
                                onClick={handleMenuItemClick}
                                sx={{ my: 2, color: 'white', display: 'block' }}
                            >
                                {page}
                            </Button>
                        ))}
                    </Box>

                    <Box sx={{ flexGrow: 0 }}>
                        <Button 
                            onClick={logout}
                            sx={{ my: 2, color: 'white', display: 'block' }}
                        >
                            Logg ut
                        </Button>
                    </Box>

                </Toolbar>
            </Container>
        </AppBar>
    );
}