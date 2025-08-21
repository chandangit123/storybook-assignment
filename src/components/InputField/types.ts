export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

/** Additive, optional props (doesn't break the base interface) */
export interface InputFieldExtraProps {
  id?: string;
  name?: string;
  type?: 'text' | 'password' | 'email' | 'number';
  loading?: boolean;
  clearable?: boolean;
  className?: string;
}

export type InputFieldAllProps = InputFieldProps & InputFieldExtraProps;
