import type { FieldValues } from "react-hook-form";
import { InputAdornment, TextField } from "@mui/material";
import userIcon from "@/assets/icon_user_input.svg";
import type { IInput } from "./Form.type";

const Input = <T extends FieldValues>({
  type,
  name,
  placeholder,
  register,
  errors,
  autoComplete,
}: IInput<T>) => {
  const { onChange, ...registerProps } = register(name, {
    required: `Please enter ${placeholder?.toLowerCase() ?? String(name)}`,
    validate: (value) => {
      if (type === "email") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) || "Please enter a valid email address";
      }

      return true;
    },
    setValueAs: (value) => (typeof value === "string" ? value.trim() : value),
  });

  const errorId = `${name}-error`;

  return (
    <div className="grid gap-1">
      <TextField
        label={placeholder}
        id={`${name}-input`}
        type={type}
        autoComplete={autoComplete}
        variant="outlined"
        size="small"
        fullWidth
        required
        error={Boolean(errors)}
        {...registerProps}
        onChange={onChange}
        slotProps={{
          htmlInput: {
            "aria-invalid": Boolean(errors) || undefined,
            "aria-describedby": errors?.message ? errorId : undefined,
          },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                {type === "email" ? (
                  <svg
                    width="17"
                    height="14"
                    viewBox="0 0 17 14"
                    fill="#999999"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M16.6667 1.66667C16.6667 0.75 15.9167 0 15 0H1.66667C0.75 0 0 0.75 0 1.66667V11.6667C0 12.5833 0.75 13.3333 1.66667 13.3333H15C15.9167 13.3333 16.6667 12.5833 16.6667 11.6667V1.66667ZM15 1.66667L8.33333 5.83333L1.66667 1.66667H15ZM15 11.6667H1.66667V3.33333L8.33333 7.5L15 3.33333V11.6667Z" />
                  </svg>
                ) : (
                  <img src={userIcon} alt="" aria-hidden="true" />
                )}
              </InputAdornment>
            ),
          },
        }}
      />
      {errors?.message ? (
        <span id={errorId} role="alert" className="text-xs text-[#b91c1c]">
          {errors.message}
        </span>
      ) : null}
    </div>
  );
};

export default Input;
