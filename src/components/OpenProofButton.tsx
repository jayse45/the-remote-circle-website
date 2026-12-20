"use client";

import Image from "next/image";

interface OpenProofButtonProps {
  proofId: string;
  src: string;
  alt: string;
  caption: string;
  className?: string;
  ariaLabel: string;
}

export function OpenProofButton({
  proofId,
  src,
  alt,
  caption,
  className = "mentor-proof-thumb",
  ariaLabel,
}: OpenProofButtonProps) {
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("open-proof-lightbox", { detail: { id: proofId } })
        )
      }
    >
      <span className="mentor-proof-img-box">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 620px) 45vw, 150px"
          style={{ objectFit: "cover", objectPosition: "50% 42%" }}
        />
      </span>
      <span className="mentor-thumb-caption">{caption}</span>
    </button>
  );
}
