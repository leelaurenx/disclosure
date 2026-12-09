import { cva, type VariantProps } from "class-variance-authority";
import {
  Check,
  CircleAlert,
  Info,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn";

// Vendored from prosperhealth/core → packages/frontend/src/components/Alert.
// Every message box is an Alert, with no border. Semantic variants map to the
// palette's semantic token pairs.
const alertVariants = cva("flex gap-3 rounded-lg p-4", {
  variants: {
    variant: {
      success: "bg-mint text-clover",
      info: "bg-sky text-royal",
      "mild-warning": "bg-butter text-burnt",
      warning: "bg-rose text-burnt",
      neutral: "bg-gray-100 text-gray-800",
    },
  },
  defaultVariants: { variant: "info" },
});

const icons: Record<string, LucideIcon> = {
  success: Check,
  info: Info,
  "mild-warning": CircleAlert,
  warning: TriangleAlert,
  neutral: CircleAlert,
};

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {
  icon?: LucideIcon | null;
}

export function Alert({
  className,
  variant = "info",
  icon,
  children,
  ...props
}: AlertProps) {
  const Icon = icon === null ? null : (icon ?? icons[variant ?? "info"]);
  return (
    <div className={cn(alertVariants({ variant }), className)} {...props}>
      {Icon && <Icon className="mt-0.5 size-5 shrink-0" />}
      <div className="flex-1 text-sm leading-relaxed text-black">{children}</div>
    </div>
  );
}

export function AlertTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("font-semibold", className)} {...props} />;
}

export function AlertDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <div className={cn("text-sm", className)} {...props} />;
}
