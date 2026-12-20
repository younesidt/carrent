interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({
  className = 'text-[24px] sm:text-[28px] leading-[26px] sm:leading-[30px] tracking-[-0.8px]',
}: BrandLogoProps) {
  return (
    <span
      className={`inline-block select-none font-extrabold text-[#141414] whitespace-nowrap shrink-0 ${className}`}
      style={{ fontFamily: '"Syne", sans-serif' }}
    >
      Rifii Rent Car
    </span>
  );
}
