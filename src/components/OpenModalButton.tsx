"use client";

interface OpenModalButtonProps {
  service: string;
  className?: string;
  id?: string;
  children: React.ReactNode;
}

export function OpenModalButton({ service, className, id, children }: OpenModalButtonProps) {
  return (
    <button
      type="button"
      className={className}
      id={id}
      onClick={() =>
        window.dispatchEvent(new CustomEvent("open-apply-modal", { detail: service }))
      }
    >
      {children}
    </button>
  );
}
