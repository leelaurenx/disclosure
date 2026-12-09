import * as React from "react";
import { cn } from "../lib/cn";

// Vendored from @prosper/frontend (prosperhealth/core) components/Input.tsx.
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isInvalid?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, isInvalid, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "w-full rounded-md border-2 border-gray-200 bg-white px-2.5 py-2.5 text-base text-black transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-700 focus:border-clover focus:outline-none disabled:cursor-not-allowed disabled:border-gray-100 disabled:bg-gray-100 disabled:placeholder:text-transparent",
          className,
          isInvalid && "border-coral",
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
