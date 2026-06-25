import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold tracking-tight transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 active:scale-[0.97]",
  {
    variants: {
      variant: {
        // Primary brand action (deep rose)
        default:
          "bg-berry text-cream shadow-[0_10px_30px_-10px_rgba(210,114,127,0.7)] hover:bg-berry-deep hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_rgba(181,88,106,0.7)]",
        // WhatsApp order action (brand green)
        whatsapp:
          "bg-whatsapp text-white shadow-[0_12px_34px_-10px_rgba(37,211,102,0.75)] hover:bg-whatsapp-deep hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-12px_rgba(18,140,126,0.7)]",
        outline:
          "border-2 border-rose/80 bg-white/60 text-cocoa backdrop-blur-sm hover:border-berry hover:bg-white hover:-translate-y-0.5",
        ghost: "text-cocoa hover:bg-blush",
      },
      size: {
        default: "h-12 px-7 text-base",
        sm: "h-10 px-5 text-sm",
        lg: "h-14 px-9 text-lg",
        xl: "h-16 px-10 text-lg md:text-xl",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
