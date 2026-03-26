import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};
/**
 * FormField
 *
 * Reusable wrapper for form inputs.
 * Renders label, field content, and associated error message.
 */
const FormField = ({
  id,
  label,
  error,
  required = false,
  children,
}: FormFieldProps) => {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-gray-700">
        {label} {required ? "*" : ""}
      </label>
      <div className="mt-1">{children}</div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
