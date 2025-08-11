import React from "react";
import { useForm } from "react-hook-form";
import type { FieldError } from "react-hook-form";

interface LabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  error?: FieldError;
}

const LabelInput: React.FC<LabelInputProps> = ({ name, error, ...rest }) => {
  return (
    <div className="w-full mb-4">
      <label htmlFor={name} className="block text-sm font-medium mb-1">
        {/* label */}
      </label>
      <input
        id={name}
        name={name}
        className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none sm:text-sm ${
          error
            ? "border-red-500 focus:ring-red-500 focus:border-red-500"
            : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
        }`}
        {...rest}
      />
      {error?.message && (
        <p className="mt-1 text-sm text-red-600">{error.message}</p>
      )}
    </div>
  );
};

export default LabelInput;
