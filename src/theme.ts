import { createTheme, MantineThemeOverride } from '@mantine/core';

const theme: MantineThemeOverride = createTheme({
    /** Put your mantine theme override here */
    colors: {
        'royal-burgundy': [
            "#ffecec",
            "#f9d8da",
            "#ecafb3",
            "#e08489",
            "#d65f66",
            "#d0474f",
            "#ce3a43",
            "#b72c35",
            "#a4252e",
            "#911a26"
          ]
    },
    primaryColor: 'royal-burgundy'

});

export default theme;