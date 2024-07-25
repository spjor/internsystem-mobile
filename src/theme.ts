import { createTheme, MantineThemeOverride } from '@mantine/core';

const theme: MantineThemeOverride = createTheme({
    /** Put your mantine theme override here */
    colors: {
        'royal-burgundy': [
            "#fbefef",
            "#f0dbdb",
            "#e3b2b2",
            "#d88786",
            "#cf6462",
            "#ca4d4a",
            "#c8413e",
            "#b13330",
            "#9e2c2a",
            "#8b2323"
          ]
    },
    primaryColor: 'royal-burgundy'

});

export default theme;