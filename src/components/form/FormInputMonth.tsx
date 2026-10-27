import type { IFormInputMonth } from "./Form.type";
import { Controller, type FieldValues } from "react-hook-form";
import { FormControl, FormHelperText } from "@mui/material";
import InputMonth from "./InputMonth";

function FormInputMonth<T extends FieldValues>({
  control,
  name,
  errors,
}: IFormInputMonth<T>) {
  const hasError = Boolean(errors);

  return (
    <FormControl fullWidth required error={hasError} size="small">
      <Controller
        name={name}
        control={control}
        rules={{ required: "Please choose a month" }}
        render={({ field }) => (
          <InputMonth
            value={field.value ?? ""}
            onChange={field.onChange}
            onBlur={field.onBlur}
          />
        )}
      />
      {errors?.message ? (
        <FormHelperText error>{errors.message}</FormHelperText>
      ) : null}
    </FormControl>
  );
}

export default FormInputMonth;
