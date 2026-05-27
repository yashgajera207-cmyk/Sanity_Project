import Container from "../layout/Container";
import Button from "../ui/Button";

interface CTAProps {
  data: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
    image?: {
      asset?: {
        url: string;
      };
    };
  };
}

export default function CTA({ data }: CTAProps) {
  return (
    <section className="py-24">
      <Container>
        <div
          className="
            bg-[#F3F3F3]
            rounded-[45px]
            p-8
            lg:p-16
          "
        >
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">{data.title}</h2>

              <p className="mb-8 max-w-lg">{data.description}</p>

              <Button href={data.buttonLink}>{data.buttonText}</Button>
            </div>

            <div>
              {data?.image?.asset?.url ? (
                <img
                  src={data.image.asset.url}
                  alt={data.title}
                  className="w-full max-w-md mx-auto"
                />
              ) : (
                <div>No Image Found</div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
