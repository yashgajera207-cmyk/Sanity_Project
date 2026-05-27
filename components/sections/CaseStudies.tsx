import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import CaseStudyCard from "../ui/CaseStudyCard";

interface CaseStudiesProps {
  data: {
    heading: string;
    description: string;

    studies: {
      _key: string;
      description: string;
      link: string;
    }[];
  };
}

export default function CaseStudies({
  data,
}: CaseStudiesProps) {
  return (
    <section className="py-24">
      <Container>

        {/* Heading + Description */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-6 mb-16">
          
          <SectionHeading
            title={data.heading}
            description=""
          />

          <p className="max-w-2xl text-lg text-[#191A23]">
            {data.description}
          </p>

        </div>

        {/* Case Studies */}
        <div
          className="
            bg-[#191A23]
            rounded-[45px]
            grid
            lg:grid-cols-3
            overflow-hidden
          "
        >
          {data.studies?.map(
            (study, index) => (
              <div
                key={study._key}
                className={`
                  px-12
                  py-16
                  ${
                    index !== data.studies.length - 1
                      ? "border-r border-white/20"
                      : ""
                  }
                `}
              >
                <CaseStudyCard
                  description={study.description}
                  link={study.link}
                />
              </div>
            )
          )}
        </div>

      </Container>
    </section>
  );
}