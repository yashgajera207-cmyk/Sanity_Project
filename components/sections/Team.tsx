import Container from "../layout/Container";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import TeamCard from "../ui/TeamCard";

interface TeamProps {
  data: {
    heading: string;
    description?: string;

    members: {
      _key: string;
      name: string;
      designation: string;
      description: string;

      image?: {
        asset?: {
          url: string;
        };
      };
    }[];
  };
}

export default function Team({
  data,
}: TeamProps) {
  return (
    <section className="py-24">
      <Container>

        <SectionHeading
          title={data.heading}
          description={data.description}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {data.members?.map(
            (member) => (
              <TeamCard
                key={member._key}
                name={member.name}
                designation={
                  member.designation
                }
                description={
                  member.description
                }
                image={
                  member.image?.asset
                    ?.url
                }
              />
            )
          )}

        </div>

        <div className="mt-10 flex justify-end">
          <Button>
            See all team
          </Button>
        </div>

      </Container>
    </section>
  );
}