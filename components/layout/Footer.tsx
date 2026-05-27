import Link from "next/link";

import Container from "./Container";

export default function Footer() {
  return (
    <footer className="mt-24 mb-10">
      <Container>

        <div className="bg-[#191A23] text-white rounded-[40px] p-8 md:p-12">

          {/* Top */}

          <div className="flex flex-col lg:flex-row justify-between gap-10">

            <div>

              <div className="flex items-center gap-2 mb-8">
                <span className="text-2xl">
                  ★
                </span>

                <span className="text-2xl font-bold">
                  Positivus
                </span>
              </div>

              <span className="bg-[#B9FF66] text-[#191A23] px-3 py-1 rounded-md font-medium">
                Contact us:
              </span>

              <div className="mt-6 space-y-3">

                <p>
                  Email:
                  info@positivus.com
                </p>

                <p>
                  Phone:
                  555-567-8901
                </p>

                <p>
                  Address:
                  1234 Main St,
                  Moonstone City,
                  Stardust State 12345
                </p>

              </div>

            </div>

            <div className="flex-1">

              <nav className="flex flex-wrap gap-6 mb-8">

                <Link href="/">
                  About us
                </Link>

                <Link href="/">
                  Services
                </Link>

                <Link href="/">
                  Use Cases
                </Link>

                <Link href="/">
                  Pricing
                </Link>

                <Link href="/">
                  Blog
                </Link>

              </nav>

              <div className="bg-[#292A32] rounded-2xl p-6 flex flex-col md:flex-row gap-4">

                <input
                  type="email"
                  placeholder="Email"
                  className="
                    flex-1
                    bg-transparent
                    border
                    border-white/20
                    rounded-xl
                    px-5
                    py-4
                    outline-none
                  "
                />

                <button
                  className="
                    bg-[#B9FF66]
                    text-[#191A23]
                    px-6
                    py-4
                    rounded-xl
                    font-semibold
                  "
                >
                  Subscribe to news
                </button>

              </div>

            </div>

          </div>

          <div className="border-t border-white/10 my-10" />

          <div className="flex flex-col md:flex-row gap-4 justify-between">

            <p>
              © 2025 Positivus.
              All Rights Reserved.
            </p>

            <Link href="/">
              Privacy Policy
            </Link>

          </div>

        </div>

      </Container>
    </footer>
  );
}