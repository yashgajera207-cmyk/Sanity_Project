import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import ServiceCard from "../ui/ServiceCard";

interface ServicesProps {
  data: {
    heading: string;
    description: string;

    items: {
      _key: string;
      title: string;
      description?: string;
      image?: {
        asset?: {
          url: string;
        };
      };
      variant?: "light" | "dark" | "green";
    }[];
  };
}

export default function Services({ data }: ServicesProps) {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading title={data.heading} description={data.description} />

        <div className="grid lg:grid-cols-2 gap-8">
          {data.items?.map((item) => (
            <ServiceCard
              key={item._key}
              title={item.title}
              description={item.description}
              image={item.image?.asset?.url}
              variant={item.variant || "light"}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
