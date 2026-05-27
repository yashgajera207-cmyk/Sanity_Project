import Container from "../layout/Container";
import Button from "../ui/Button";

interface HeroProps {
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

export default function Hero({
  data,
}: HeroProps) {
  return (
    <section className="py-16 lg:py-24">
      <Container>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-8">
              {data.title}
            </h1>

            <p className="text-lg mb-10 max-w-xl">
              {data.description}
            </p>

            <Button href={data.buttonLink}>
              {data.buttonText}
            </Button>

          </div>

          <div>
            {data.image?.asset?.url && (
              <img
                src={data.image.asset.url}
                alt={data.title}
                className="w-full"
              />
            )}
          </div>

        </div>

      </Container>
    </section>
  );
}