import {
  FormControl,
  FormHelperText,
  InputAdornment,
  InputLabel,
  OutlinedInput,
} from "@mui/material";
import type { IMoneyInput } from "./Form.type";
import type { FieldValues } from "react-hook-form";
import { currencySymbols, usePreferredCurrency } from "@/hooks/useMoney";

const InputMoney = <T extends FieldValues>({
  name,
  placeholder,
  type,
  register,
  errors,
  isExpense = false,
}: IMoneyInput<T>) => {
  const currency = usePreferredCurrency();
  const registerProps = register(name, {
    required: `Please enter ${placeholder.toLowerCase()}`,
    max: {
      value: 1_000_000,
      message: "Value exceeds the maximum limit",
    },
    min: {
      value: 0.01,
      message: "Value must be greater than zero",
    },
    valueAsNumber: true,
    validate: {
      validNumber: (value) =>
        Number.isFinite(value) || "Enter a correct number",
      precision: (value) =>
        Math.abs(value * 100 - Math.round(value * 100)) < 0.000001 ||
        "A maximum of two digits after the decimal point is allowed",
    },
  });

  return (
    <FormControl
      error={Boolean(errors)}
      required
      size="small"
      variant="outlined"
      fullWidth
    >
      <InputLabel htmlFor={name}>{placeholder}</InputLabel>
      <OutlinedInput
        inputProps={{ step: 0.01 }}
        error={Boolean(errors)}
        {...registerProps}
        id={name}
        type={type}
        label={placeholder}
        startAdornment={
          isExpense ? <InputAdornment position="start">−</InputAdornment> : undefined
        }
        endAdornment={
          <InputAdornment position="end">{currencySymbols[currency]}</InputAdornment>
        }
      />
      {errors?.message ? (
        <FormHelperText error>{errors.message}</FormHelperText>
      ) : null}
    </FormControl>
  );
};

export default InputMoney;
