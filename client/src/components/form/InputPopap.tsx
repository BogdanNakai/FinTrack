import {
  FormControl,
  FormHelperText,
  OutlinedInput,
  InputLabel,
} from "@mui/material";
import type { IPopapInput } from "./Form.type";
import type { FieldValues } from "react-hook-form";

const InputPopap = <T extends FieldValues>({
  type,
  name,
  placeholder,
  register,
  errors,
  autoComplete,
}: IPopapInput<T>) => {
  const registerProps = register(name, {
    required: `Please enter ${placeholder.toLowerCase()}`,
    validate: (value) => value.trim().length > 0 || "This field is required",
    setValueAs: (value) => (typeof value === "string" ? value.trim() : value),
  });

  return (
    <FormControl
      size="small"
      required
      error={Boolean(errors)}
      variant="outlined"
      fullWidth
    >
      <InputLabel htmlFor={name}>{placeholder}</InputLabel>
      <OutlinedInput
        error={Boolean(errors)}
        {...registerProps}
        id={name}
        type={type}
        autoComplete={autoComplete}
        label={placeholder}
      />
      {errors?.message ? (
        <FormHelperText error>{errors.message}</FormHelperText>
      ) : null}
    </FormControl>
  );
};

export default InputPopap;
