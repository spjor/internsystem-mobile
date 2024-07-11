import logo_burgundy from 'src/images/logo/kronbar_burgundy_no_name_719.png';

interface KronbarLogoProps {
    size: string | number,
}

export default function KronbarLogo({ size }: KronbarLogoProps) {
    return <img src={logo_burgundy} height={size} />
}