import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const styles = {
    primary:
      "bg-[#191A23] text-white hover:opacity-90",
    secondary:
      "border border-[#191A23] text-[#191A23] hover:bg-[#191A23] hover:text-white",
  };

  const classes = `
    inline-flex
    items-center
    justify-center
    px-6
    py-4
    rounded-xl
    font-medium
    transition-all
    duration-300
    ${styles[variant]}
    ${className}
  `;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes}>
      {children}
    </button>
  );
}