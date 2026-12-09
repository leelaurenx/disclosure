import * as React from "react";
import { cn } from "../lib/cn";

// Vendored from @prosper/frontend (prosperhealth/core) components/ValidationWrapper.tsx.
export const ValidationWrapper = ({
  children,
  isInvalid,
  className,
}: {
  children: React.ReactNode;
  isInvalid: boolean;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        {
          "w-fit p-2": true,
          "rounded-md border border-red-500 bg-red-50": isInvalid,
        },
        className,
      )}
    >
      {children}
    </div>
  );
};
