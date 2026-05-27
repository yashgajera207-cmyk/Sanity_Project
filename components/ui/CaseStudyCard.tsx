import Link from "next/link";

interface CaseStudyCardProps {
  description: string;
  link?: string;
}

export default function CaseStudyCard({
  description,
  link,
}: CaseStudyCardProps) {
  return (
    <div
      className="
        text-white
        px-8
        py-10
      "
    >
      <p className="mb-8">
        {description}
      </p>

      <Link
        href={link || "/"}
        className="
          text-[#B9FF66]
          flex
          items-center
          gap-2
          font-medium
        "
      >
        Learn more →
      </Link>
    </div>
  );
}