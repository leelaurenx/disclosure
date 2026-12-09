import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "./Button";
import { Input } from "./Input";
import { ValidationWrapper } from "./ValidationWrapper";

// Vendored from @prosper/frontend (prosperhealth/core) components/RadioButton.tsx.
// This is the Prosper "Select" (pill) component: a single-choice group rendered
// as pill Buttons — selected = primary (filled), unselected = secondary (outline).

export type RadioButtonValue = string | boolean | null;

export interface OtherOption<T extends RadioButtonValue> {
  value: T;
  text: string;
  onTextChange: (text: string) => void;
  placeholder?: string;
}

export interface RadioButtonProps<T extends RadioButtonValue> {
  size?: "sm" | "md" | "lg";
  value: T;
  disabled?: boolean;
  options: ReadonlyArray<{ value: T; label: React.ReactNode }>;
  onValueChange: (value: T) => void;
  invalidFields?: ReadonlyArray<string>;
  fieldName?: string;
  verticalLayout?: boolean;
  otherOption?: OtherOption<T>;
}

/**
 * A simple, flexible radio button group implemented with buttons.
 */
export function RadioButton<T extends RadioButtonValue>({
  value,
  onValueChange,
  options,
  size = "md",
  disabled = false,
  invalidFields = [],
  fieldName,
  verticalLayout = false,
  otherOption,
}: RadioButtonProps<T>) {
  const content = (
    <div
      className={cn("flex gap-2", {
        "flex-col": verticalLayout,
        "flex-wrap": !verticalLayout,
      })}
    >
      {options.map((option) => (
        <Button
          key={String(option.value)}
          size={size}
          variant={value === option.value ? "primary" : "secondary"}
          className={cn(
            "w-fit",
            value === option.value &&
              "border-2 border-transparent disabled:bg-clover/60 disabled:text-white",
          )}
          onClick={() => onValueChange(option.value)}
          disabled={disabled}
        >
          {option.label}
        </Button>
      ))}
      {otherOption && (
        <div className="flex w-full items-start gap-2">
          <Button
            size={size}
            variant={value === otherOption.value ? "primary" : "secondary"}
            className={cn(
              "w-fit shrink-0",
              value === otherOption.value &&
                "disabled:bg-clover/60 disabled:text-white",
            )}
            onClick={() => onValueChange(otherOption.value)}
            disabled={disabled}
          >
            Other
          </Button>
          {value === otherOption.value && (
            <Input
              className="w-full"
              value={otherOption.text}
              onChange={(e) => otherOption.onTextChange(e.target.value)}
              placeholder={otherOption.placeholder ?? "Please describe..."}
              disabled={disabled}
            />
          )}
        </div>
      )}
    </div>
  );

  if (fieldName && invalidFields.length > 0) {
    return (
      <ValidationWrapper isInvalid={invalidFields.includes(fieldName)}>
        {content}
      </ValidationWrapper>
    );
  }

  return content;
}
