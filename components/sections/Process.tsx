import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import Accordion from "../ui/Accordion";

interface ProcessProps {
  data: {
    heading: string;
    description?: string;

    steps: {
      _key: string;
      stepNumber: string;
      title: string;
      description: string;
    }[];
  };
}

export default function Process({
  data,
}: ProcessProps) {
  return (
    <section className="py-24">
      <Container>

        {/* Heading + Description */}
        <div className="flex flex-col lg:flex-row lg:items-start gap-6 mb-16">

          <SectionHeading
            title={data.heading}
            description=""
          />

          {data.description && (
            <p className="max-w-xl text-lg text-[#191A23]">
              {data.description}
            </p>
          )}

        </div>

        {/* Process Steps */}
        <div className="space-y-8">

          {data.steps?.map(
            (step, index) => (
              <Accordion
                key={step._key}
                number={step.stepNumber}
                title={step.title}
                description={step.description}
                defaultOpen={index === 0}
              />
            )
          )}

        </div>

      </Container>
    </section>
  );
}