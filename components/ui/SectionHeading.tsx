interface SectionHeadingProps {
  title: string;
  description?: string;
}

export default function SectionHeading({
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-16 flex flex-col lg:flex-row lg:items-center gap-6">
      <div>
        <span className="bg-[#B9FF66] px-3 py-1 rounded-md text-3xl font-bold text-[#191A23]">
          {title}
        </span>
      </div>

      {description && (
        <p className="max-w-xl text-[#191A23]">
          {description}
        </p>
      )}
    </div>
  );
}