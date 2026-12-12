import Image from "next/image";
import Link from "next/link";

export function BrandLogo() {
  return (
    <Link href="/" aria-label="Bhim Tamang – AI Marketing Strategist home" className="inline-flex">
      <Image
        src="/logo.webp"
        width={338}
        height={127}
        alt="Bhim Tamang – AI Marketing Strategist"
        priority
        className="h-auto w-[250px] sm:w-[300px]"
      />
    </Link>
  );
}
