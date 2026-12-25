import React from "react";

type ButtonProp = {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  type: "submit" | "reset" | "button" | undefined;
};

export default function PrimaryButton({
  label,
  icon,
  onClick,
  type,
}: ButtonProp) {
  return (
    <button className="primary-btn" onClick={onClick} type={type}>
      <div className="flex flex-row justify-center gap-3">
        {icon && icon}
        {label}
      </div>
    </button>
  );
}
