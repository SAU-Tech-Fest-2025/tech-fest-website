"use client";

import Magnetic from "./Magnetic";
import { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
};

export default function MagneticButton({
  children,
  className = "",
  ...props
}: Props) {
  return (
    <Magnetic>
      <button
        data-cursor="link"
        className={className}
        {...props}
      >
        {children}
      </button>
    </Magnetic>
  );
}