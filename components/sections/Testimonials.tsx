"use client";

import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import TestimonialCard from "../ui/TestimonialCard";

interface TestimonialsProps {
  data: {
    heading: string;
    description?: string;

    testimonials: {
      _key: string;
      quote: string;
      name: string;
      designation: string;
    }[];
  };
}

export default function Testimonials({
  data,
}: TestimonialsProps) {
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
            <p className="max-w-2xl text-lg text-[#191A23]">
              {data.description}
            </p>
          )}

        </div>

        {/* Testimonials */}
        <div
          className="
            bg-[#191A23]
            rounded-[45px]
            p-10
          "
        >
          <div className="grid lg:grid-cols-3 gap-8">

            {data.testimonials?.map(
              (item) => (
                <TestimonialCard
                  key={item._key}
                  quote={item.quote}
                  name={item.name}
                  designation={item.designation}
                />
              )
            )}

          </div>
        </div>

      </Container>
    </section>
  );
}