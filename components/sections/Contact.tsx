import Container from "../layout/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";

interface ContactProps {
  data: {
    heading: string;
    description?: string;
  };
}

export default function Contact({
  data,
}: ContactProps) {
  return (
    <section className="py-24">
      <Container>

        <SectionHeading
          title={data.heading}
          description={data.description}
        />

        <div
          className="
            bg-[#F3F3F3]
            rounded-[45px]
            p-8
            lg:p-16
          "
        >
          <form className="max-w-2xl">

            <div className="mb-6">
              <label className="block mb-2">
                Name
              </label>

              <input
                type="text"
                className="
                  w-full
                  border
                  rounded-xl
                  p-4
                "
              />
            </div>

            <div className="mb-6">
              <label className="block mb-2">
                Email
              </label>

              <input
                type="email"
                className="
                  w-full
                  border
                  rounded-xl
                  p-4
                "
              />
            </div>

            <div className="mb-8">
              <label className="block mb-2">
                Message
              </label>

              <textarea
                rows={6}
                className="
                  w-full
                  border
                  rounded-xl
                  p-4
                "
              />
            </div>

            <Button>
              Send Message
            </Button>

          </form>
        </div>

      </Container>
    </section>
  );
}