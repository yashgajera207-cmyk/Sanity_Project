interface TestimonialCardProps {
  quote: string;
  name: string;
  designation: string;
}

export default function TestimonialCard({
  quote,
  name,
  designation,
}: TestimonialCardProps) {
  return (
    <div className="px-4">

      <div
        className="
          relative
          border
          border-[#B9FF66]
          rounded-[45px]
          p-8
          text-white
          min-h-[240px]
        "
      >
        <p>{quote}</p>
      </div>

      <div className="mt-8 ml-8">

        <h4
          className="
            text-[#B9FF66]
            font-semibold
          "
        >
          {name}
        </h4>

        <p className="text-white">
          {designation}
        </p>

      </div>

    </div>
  );
}