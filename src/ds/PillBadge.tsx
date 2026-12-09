import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../lib/cn";

// Vendored from prosperhealth/core → packages/frontend/src/components/PillBadge.
// Small rounded status/tag pill. Semantic variant names (not legacy aliases).
const pillVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-medium",
  {
    variants: {
      color: {
        neutral: "bg-gray-100 text-gray-800",
        normal: "bg-mint text-clover",
        mild: "bg-butter text-burnt",
        moderate: "bg-cream text-burnt",
        severe: "bg-rose text-burnt",
        great: "bg-clover text-white",
        bold: "bg-lime text-evergreen",
        blue: "bg-sky text-royal",
      },
    },
    defaultVariants: { color: "normal" },
  },
);

export interface PillBadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color">,
    VariantProps<typeof pillVariants> {
  icon?: React.ReactNode;
}

export function PillBadge({
  className,
  color,
  icon,
  children,
  ...props
}: PillBadgeProps) {
  return (
    <span className={cn(pillVariants({ color }), className)} {...props}>
      {icon}
      {children}
    </span>
  );
}
