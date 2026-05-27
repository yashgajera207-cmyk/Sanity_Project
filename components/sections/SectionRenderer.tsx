import Hero from "./Hero";
import LogoCloud from "./LogoCloud";
import Services from "./Services";
import CTA from "./CTA";
import CaseStudies from "./CaseStudies";
import Process from "./Process";
import Team from "./Team";
import Testimonials from "./Testimonials";
import Contact from "./Contact";

interface Props {
  section: any;
}

export default function SectionRenderer({
  section,
}: Props) {
  switch (section._type) {
    case "hero":
      return (
        <Hero
          data={section}
        />
      );

    case "logoCloud":
      return (
        <LogoCloud
          data={section}
        />
      );

    case "services":
      return (
        <Services
          data={section}
        />
      );

    case "cta":
      return (
        <CTA
          data={section}
        />
      );

    case "caseStudies":
      return (
        <CaseStudies
          data={section}
        />
      );

    case "process":
      return (
        <Process
          data={section}
        />
      );

    case "team":
      return (
        <Team
          data={section}
        />
      );

    case "testimonials":
      return (
        <Testimonials
          data={section}
        />
      );

    case "contact":
      return (
        <Contact
          data={section}
        />
      );

    default:
      return null;
  }
}