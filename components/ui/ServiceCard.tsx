import Image from "next/image";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  description?: string;
  image?: string;
  variant?: "light" | "dark" | "green";
}

export default function ServiceCard({
  title,
  description,
  image,
  variant = "light",
}: ServiceCardProps) {
  const styles = {
    light: "bg-[#F3F3F3] text-[#191A23]",
    dark: "bg-[#191A23] text-white",
    green: "bg-[#B9FF66] text-[#191A23]",
  };

  return (
    <div
      className={`
        ${styles[variant]}
        rounded-[45px]
        border
        border-[#191A23]
        shadow-[0_6px_0_#191A23]
        p-8 lg:p-10
        min-h-[320px]
        flex
        justify-between
        gap-6
      `}
    >
      {/* Left Content */}
      <div className="flex flex-col justify-between flex-1">

        <div>

          <span
            className={`
              inline-block
              px-3
              py-1
              rounded-md
              text-2xl
              lg:text-3xl
              font-semibold
              leading-tight
              ${
                variant === "dark"
                  ? "bg-white text-[#191A23]"
                  : "bg-[#B9FF66] text-[#191A23]"
              }
            `}
          >
            {title}
          </span>

          {description && (
            <p
              className={`
                mt-5
                text-sm
                lg:text-base
                leading-relaxed
                max-w-xs
                ${
                  variant === "dark"
                    ? "text-gray-300"
                    : "text-[#4B5563]"
                }
              `}
            >
              {description}
            </p>
          )}

        </div>

        <Link
          href="/"
          className="flex items-center gap-3 mt-6"
        >
          <span
            className={`
              w-10
              h-10
              rounded-full
              flex
              items-center
              justify-center
              text-lg
              ${
                variant === "dark"
                  ? "bg-white text-[#191A23]"
                  : "bg-[#191A23] text-[#B9FF66]"
              }
            `}
          >
            ↗
          </span>

          <span
            className={
              variant === "dark"
                ? "text-white"
                : ""
            }
          >
            Learn more
          </span>
        </Link>

      </div>

      {/* Right Image */}
      {image && (
        <div className="flex items-center justify-center">

          <Image
            src={image}
            alt={title}
            width={220}
            height={180}
            className="
              object-contain
              max-w-[180px]
              lg:max-w-[220px]
            "
          />

        </div>
      )}
    </div>
  );
}