import { useRef } from "react";

/**
 * Subtle 3D tilt + cursor-following spotlight.
 * Writes CSS custom properties (--mx / --my) consumed by `.spotlight::after`,
 * and a small rotateX/rotateY transform while the pointer moves.
 * Automatically disabled for touch devices and reduced-motion users.
 */
export default function TiltCard({
  children,
  className = "",
  max = 5,
  as: Tag = "div",
  ...rest
}) {
  const ref = useRef(null);

  const handlePointerMove = (event) => {
    const node = ref.current;
    if (!node || event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    node.style.setProperty("--mx", `${x}px`);
    node.style.setProperty("--my", `${y}px`);
    node.style.transform = `perspective(1000px) rotateX(${(
      (0.5 - y / rect.height) * max
    ).toFixed(2)}deg) rotateY(${(((x / rect.width - 0.5) * max)).toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    const node = ref.current;
    if (node) node.style.transform = "";
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`tilt ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
