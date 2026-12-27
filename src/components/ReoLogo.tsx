import Image from "next/image";

interface ReoLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export default function ReoLogo({
  variant = "light",
  className = "h-8 w-auto",
}: ReoLogoProps) {
  const src =
    variant === "dark" ? "/images/logo-REO-light.png" : "/images/logo-REO.png";

  return (
    <Image
      src={src}
      alt="REO — Royal Event Organizer"
      width={512}
      height={248}
      priority
      className={`aspect-[512/248] w-auto object-contain ${className}`}
    />
  );
}
