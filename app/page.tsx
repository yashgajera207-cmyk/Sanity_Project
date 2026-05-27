import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import { client } from "@/lib/sanity.client";
import { HOME_QUERY } from "@/lib/queries";

import SectionRenderer from "@/components/sections/SectionRenderer";

export default async function Home() {
  const page =
    await client.fetch(
      HOME_QUERY
    );

  if (!page) {
    return (
      <main className="p-20">
        No Page Found
      </main>
    );
  }

  return (
    <>
      <Header />

      <main>

        {page.sections?.map(
          (
            section: any,
            index: number
          ) => (
            <SectionRenderer
              key={index}
              section={
                section
              }
            />
          )
        )}

      </main>

      <Footer />
    </>
  );
}