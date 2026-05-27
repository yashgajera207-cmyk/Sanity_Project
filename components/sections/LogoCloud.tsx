import Image from "next/image";
import Container from "../layout/Container";
import { urlFor } from "../../lib/image";

interface LogoCloudProps {
  data: {
    logos: {
      _key: string;

      image?: any;
    }[];
  };
}

export default function LogoCloud({
  data,
}: LogoCloudProps) {
  return (
    <section className="py-12">
      <Container>

        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-3
            lg:grid-cols-6
            gap-8
            items-center
          "
        >
          {data.logos?.map((logo) => (
            <div
              key={logo._key}
              className="flex justify-center"
            >
              {logo.image && (
                <Image
                  src={urlFor(logo.image).url()}
                  alt="logo"
                  width={120}
                  height={40}
                  className="
                    h-10
                    w-auto
                    object-contain
                    grayscale
                    hover:grayscale-0
                    transition-all
                    duration-300
                  "
                />
              )}
            </div>
          ))}
        </div>

      </Container>
    </section>
  );
}