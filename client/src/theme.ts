import { createTheme } from "@mui/material/styles";
import type {} from "@mui/x-date-pickers/themeAugmentation";
import { fieldStyles } from "./components/form/fieldStyles";

export const theme = createTheme({
  palette: {
    primary: { main: "#00B894" },
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
  },
  components: {
    MuiFormControl: {
      defaultProps: { size: "small", fullWidth: true },
      styleOverrides: { root: fieldStyles },
    },
    MuiTextField: {
      defaultProps: { size: "small", fullWidth: true, variant: "outlined" },
    },
    MuiPickersTextField: {
      defaultProps: { size: "small", fullWidth: true },
      styleOverrides: { root: fieldStyles },
    },
  },
});
