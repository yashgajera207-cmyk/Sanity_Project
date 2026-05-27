export interface HeroSection {
  _type: "hero";
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image?: {
    asset?: {
      url: string;
    };
  };
}

export interface LogoCloudSection {
  _type: "logoCloud";
  heading: string;
  logos: {
    _key: string;
    image: {
      asset?: {
        url: string;
      };
    };
  }[];
}

export interface ServicesSection {
  _type: "services";
  heading: string;
}

export interface CTASection {
  _type: "cta";
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image?: {
    asset?: {
      url: string;
    };
  };
}

export interface CaseStudiesSection {
  _type: "caseStudies";
  heading: string;
  studies: {
    _key: string;
    title: string;
    description: string;
    link: string;
  }[];
}

export interface ProcessSection {
  _type: "process";
  heading: string;
  steps: {
    _key: string;
    stepNumber: string;
    title: string;
    description: string;
  }[];
}

export interface TeamSection {
  _type: "team";
  heading: string;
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
}

export interface TestimonialsSection {
  _type: "testimonials";
  heading: string;
  testimonials: {
    _key: string;
    name: string;
    company: string;
    review: string;
  }[];
}

export interface ContactSection {
  _type: "contact";
  heading: string;
  title: string;
  description: string;
}