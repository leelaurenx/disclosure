import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn";

// Vendored from prosperhealth/core → packages/frontend/src/components/Button.
// Five semantic variants; sizes mirror the Figma button component.
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:text-gray-800 disabled:opacity-100",
  {
    variants: {
      variant: {
        primary: "bg-clover text-white hover:bg-evergreen disabled:bg-gray-200",
        secondary:
          "bg-white border-2 border-clover text-clover hover:bg-gray-100 hover:border-evergreen hover:text-evergreen disabled:bg-gray-200 disabled:border-gray-200",
        tertiary:
          "bg-white text-royal hover:bg-gray-100 hover:text-navy disabled:bg-gray-200",
        destructive:
          "bg-maroon text-white hover:bg-burgundy disabled:bg-gray-200",
        link: "text-royal underline underline-offset-2 hover:text-navy disabled:bg-transparent disabled:text-gray-600",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-3 text-sm",
        lg: "h-12 px-5 text-base",
      },
      iconOnly: { true: "px-0", false: "" },
    },
    compoundVariants: [
      { iconOnly: true, size: "sm", class: "w-8" },
      { iconOnly: true, size: "md", class: "w-10" },
      { iconOnly: true, size: "lg", class: "w-12" },
    ],
    defaultVariants: { variant: "primary", size: "lg", iconOnly: false },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      iconOnly,
      asChild = false,
      isLoading = false,
      loadingText = "Saving...",
      fullWidth = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    if (asChild) {
      return (
        <Slot
          className={cn(
            buttonVariants({ variant, size, iconOnly, className }),
            fullWidth && "w-full",
          )}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    const content = isLoading ? loadingText : children;

    return (
      <button
        className={cn(
          buttonVariants({ variant, size, iconOnly, className }),
          fullWidth && "w-full",
          isLoading && "cursor-not-allowed opacity-70",
        )}
        ref={ref}
        disabled={isLoading || disabled}
        {...props}
      >
        <span className="flex items-center justify-center gap-1.5">
          {isLoading && <Loader2 className="size-4 animate-spin" />}
          {!isLoading && leftIcon}
          {content}
          {!isLoading && rightIcon}
        </span>
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
