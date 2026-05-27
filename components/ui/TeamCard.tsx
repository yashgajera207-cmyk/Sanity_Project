interface TeamCardProps {
  name: string;
  designation: string;
  description: string;
  image?: string;
}

export default function TeamCard({
  name,
  designation,
  description,
  image,
}: TeamCardProps) {
  return (
    <div
      className="
        bg-white
        rounded-[40px]
        border
        border-[#191A23]
        shadow-[0_6px_0_#191A23]
        p-8
      "
    >
      <div className="flex justify-between">

        <div className="flex gap-4">

          <img
            src={
              image ||
              "/team-placeholder.png"
            }
            alt={name}
            className="
              w-20
              h-20
              rounded-full
              object-cover
            "
          />

          <div className="flex flex-col justify-end">
            <h3 className="font-bold text-xl">
              {name}
            </h3>

            <p>{designation}</p>
          </div>

        </div>

        <div
          className="
            w-8
            h-8
            rounded-full
            bg-[#191A23]
            text-[#B9FF66]
            flex
            items-center
            justify-center
          "
        >
          in
        </div>

      </div>

      <div className="border-t my-6" />

      <p>{description}</p>
    </div>
  );
}