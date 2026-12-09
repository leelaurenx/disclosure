import * as React from "react";
import { cn } from "../lib/cn";

// Vendored from prosperhealth/core → packages/frontend/src/components/FormInput/FormTextarea.
export interface FormTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  labelClassName?: string;
  errorMessage?: string;
  helperText?: string;
  characterCount?: number;
  maxCharacterCount?: number;
}

const FormTextarea = React.forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  (
    {
      className,
      label,
      labelClassName,
      errorMessage,
      helperText,
      characterCount,
      maxCharacterCount,
      id,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className={cn("text-sm font-medium text-black", labelClassName)}
          >
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            "min-h-[100px] w-full resize-none rounded-md border-2 bg-white px-2.5 py-2.5 text-base text-black",
            "placeholder:text-gray-700",
            "focus:border-clover focus:outline-none",
            errorMessage ? "border-coral bg-white" : "border-gray-200",
            className,
          )}
          {...props}
        />
        {(errorMessage || helperText || characterCount !== undefined) && (
          <div className="flex items-start gap-3 text-sm">
            {errorMessage ? (
              <p role="alert" className="font-semibold text-coral">
                {errorMessage}
              </p>
            ) : helperText ? (
              <p className="text-gray-700">{helperText}</p>
            ) : null}
            {characterCount !== undefined && (
              <span className="ml-auto shrink-0 text-gray-700">
                {maxCharacterCount !== undefined
                  ? `${characterCount} / ${maxCharacterCount}`
                  : characterCount}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

FormTextarea.displayName = "FormTextarea";

export { FormTextarea };
