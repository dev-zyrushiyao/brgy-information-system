import React from "react";

type ButtonProp = {
  label: string;
  onClick: () => void;
  type: "submit" | "reset" | "button" | undefined;
};

export default function PrimaryButton({ label, onClick, type }: ButtonProp) {
  return (
    <button className="primary-btn" onClick={onClick} type={type}>
      {label}
    </button>
  );
}
