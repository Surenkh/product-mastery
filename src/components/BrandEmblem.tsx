interface BrandEmblemProps {
  size?: number;
}

export function BrandEmblem({ size = 40 }: BrandEmblemProps) {
  return (
    <img
      src="/favicon.svg"
      alt=""
      width={size}
      height={size}
      className="brand-emblem"
      aria-hidden="true"
      decoding="async"
      draggable={false}
    />
  );
}
