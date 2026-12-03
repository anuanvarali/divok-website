import Image from "next/image";
import SiteHeader from "@/components/SiteHeader";

const WHATSAPP_BASE = "https://wa.me/917559819011";
const WHATSAPP_GENERAL = `${WHATSAPP_BASE}?text=${encodeURIComponent(
  "Hello DIVOK, I am interested in your uniform solutions. Please share more details."
)}`;

function getCategoryWhatsappUrl(categoryName: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(
    `Hello DIVOK, I would like to enquire about ${categoryName}. Please share more details.`
  )}`;
}

const categories = [
  {
    number: "01",
    name: "Corporate Uniforms",
    description: "Professional apparel for modern workplaces.",
    image: "/images/collection-corporate-uniforms.webp",
    alt: "Indian corporate professionals wearing tailored office uniforms in a modern workplace",
  },
  {
    number: "02",
    name: "School Uniforms",
    description: "Uniform solutions for educational institutions.",
    image: "/images/collection-school-uniforms.webp",
    alt: "Indian teachers and school staff wearing coordinated institutional uniforms",
  },
  {
    number: "03",
    name: "Hospitality Uniforms",
    description: "Professional clothing for hospitality teams.",
    image: "/images/collection-hospitality-uniforms.webp",
    alt: "Indian hospitality professionals including hotel receptionists, chef, and service staff in tailored uniforms",
  },
  {
    number: "04",
    name: "Healthcare Uniforms",
    description: "Professional workwear for healthcare teams.",
    image: "/images/collection-healthcare-uniforms.webp",
    alt: "Indian doctors, nurses, and medical staff wearing clinical coats and scrubs",
  },
  {
    number: "05",
    name: "Industrial Uniforms",
    description: "Practical workwear for industrial environments.",
    image: "/images/collection-industrial-uniforms.webp",
    alt: "Indian factory workers, technicians, and safety personnel wearing industrial workwear and safety gear",
  },
  {
    number: "06",
    name: "Custom Uniforms",
    description: "Customized apparel that reflects your identity.",
    image: "/images/collection-custom-uniforms.webp",
    alt: "Indian security officers, housekeeping staff, and facility professionals wearing custom workplace uniforms",
  },
  {
    number: "07",
    name: "Other Products & Accessories",
    description: "Explore complementary products and accessories.",
    image: "/images/collection-accessories.webp",
    alt: "Assorted professional uniform accessories including neckties, utility apron, lanyards, cap, and safety vest",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8f3] text-[#28251f]">
      <SiteHeader />

      <main id="main-content" className="overflow-x-clip">
        <section
          id="home"
          className="relative bg-[#f5efe5] lg:flex lg:min-h-[720px] lg:items-center lg:bg-[#eee7dc]"
        >
          <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-7 sm:px-6 sm:pb-14 sm:pt-12 lg:relative lg:z-10 lg:px-10 lg:py-24">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#7d5b29] sm:text-xs sm:tracking-[0.32em]">
              Uniform Solutions · Established 2025
            </p>

            <h1 className="mt-3 max-w-4xl text-[2rem] font-black uppercase leading-[1.06] tracking-tight text-[#28251f] min-[360px]:text-[2.35rem] min-[390px]:text-[2.6rem] sm:mt-5 sm:text-6xl lg:text-7xl xl:text-8xl">
              Your Identity.
              <span className="block text-[#a47d43]">Your Uniform.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#4a453e] sm:mt-6 sm:text-base sm:leading-7 lg:mt-8 lg:text-lg lg:leading-8">
              Professional uniform solutions designed to strengthen identity,
              confidence and professionalism across industries.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap lg:mt-10 lg:gap-4">
              <a
                href="#products"
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#28251f] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#faf8f3] transition-colors hover:bg-[#7d5b29] sm:px-8"
              >
                Explore Collections
              </a>
              <a
                href={WHATSAPP_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#28251f]/35 bg-[#faf8f3]/90 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#28251f] transition-colors hover:border-[#7d5b29] hover:bg-white hover:text-[#7d5b29] sm:px-8"
              >
                WhatsApp Enquiry
              </a>
            </div>

            <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden border border-[#dfd5c4] bg-[#eee7dc] lg:hidden">
              <Image
                src="/images/hero-indian-workforce.webp"
                alt="Diverse Indian working professionals wearing tailored uniforms across healthcare, corporate, hospitality, and industrial sectors"
                width={1376}
                height={768}
                preload
                fetchPriority="high"
                className="h-full w-full object-cover object-right"
              />
            </div>

            <div className="mt-7 grid max-w-2xl grid-cols-3 gap-3 border-t border-[#dfd6c8] pt-5 sm:mt-10 sm:gap-6 sm:pt-7 lg:mt-16">
              <div>
                <p className="text-lg font-bold text-[#a47d43] sm:text-2xl">
                  2025
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#544e46] sm:mt-2 sm:tracking-widest">
                  Established
                </p>
              </div>
              <div>
                <p className="text-lg font-bold text-[#a47d43] sm:text-2xl">
                  Kerala
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#544e46] sm:mt-2 sm:tracking-widest">
                  Coverage
                </p>
              </div>
              <div>
                <p className="text-lg font-bold text-[#a47d43] sm:text-2xl">
                  Custom
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-[#544e46] sm:mt-2 sm:tracking-widest">
                  Solutions
                </p>
              </div>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-0"
          >
            <Image
              src="/images/hero-indian-workforce.webp"
              alt=""
              width={1376}
              height={768}
              preload
              fetchPriority="high"
              className="h-full w-full object-cover object-right opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#faf8f3] via-[#faf8f3]/85 to-[#faf8f3]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#faf8f3] via-transparent to-[#faf8f3]/40" />
          </div>

          <div className="absolute bottom-7 right-10 z-10 hidden text-[11px] uppercase tracking-[0.3em] text-[#544e46] lg:block">
            DIVOK — Professional Uniform Solutions
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-16 border-y border-[#e9e2d7] bg-white py-14 sm:py-20 lg:scroll-mt-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#7d5b29] sm:tracking-[0.35em]">
                Who We Are
              </p>
              <h2 className="mt-4 text-3xl font-bold uppercase leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">
                Uniforms That
                <span className="block text-[#a47d43]">Build Identity.</span>
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#544e46] sm:mt-7 sm:text-base sm:leading-8">
                DIVOK is a uniform solutions company based in Perinthalmanna,
                Kerala. We focus on providing high-quality, affordable and
                customized uniform solutions for individuals, institutions and
                businesses.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#544e46] sm:mt-5 sm:text-base sm:leading-8">
                Our goal is to help every organization express its identity
                through professional clothing.
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 border-b-2 border-[#a47d43] text-xs font-bold uppercase tracking-widest text-[#7d5b29] transition-colors hover:border-[#28251f] hover:text-[#28251f] sm:mt-8"
              >
                Connect With DIVOK <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="pb-3 pl-3 sm:pb-5 sm:pl-5">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eee7dc]">
                  <Image
                    src="/images/about-indian-uniform-styles.webp"
                    alt="Indian professionals across corporate, healthcare, industrial, hospitality, and security sectors showcasing tailored uniform styles"
                    width={1200}
                    height={896}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 h-full w-full border border-[#a47d43]/55 sm:-bottom-5 sm:-left-5"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="divok-strength"
          className="scroll-mt-16 overflow-x-clip bg-[#f5f0e7] px-4 py-14 text-[#28251f] sm:px-6 sm:py-20 lg:scroll-mt-20 lg:px-10 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#7d5b29] sm:text-sm sm:tracking-[0.35em]">
                  The DIVOK Difference
                </p>

                <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.12] tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">
                  Empowering Every Industry,
                  <span className="block bg-gradient-to-r from-[#a47d43] via-[#b89561] to-[#6f5430] bg-clip-text text-transparent">
                    One Uniform at a Time.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#544e46] sm:mt-7 sm:text-base sm:leading-8 md:text-lg">
                  DIVOK provides customized uniform solutions for individuals,
                  institutions and businesses. From professional workwear to
                  everyday uniforms, we help organizations express their
                  identity with confidence.
                </p>

                <a
                  href="#products"
                  className="mt-6 inline-flex min-h-[44px] items-center gap-3 border-b-2 border-[#a47d43] text-xs font-bold uppercase tracking-widest text-[#7d5b29] transition-colors hover:border-[#28251f] hover:text-[#28251f] sm:mt-8 sm:text-sm"
                >
                  Explore our collections <span aria-hidden="true">→</span>
                </a>
              </div>

              <div className="grid grid-cols-2 items-center gap-3 px-2 sm:gap-4 sm:px-3 lg:px-0">
                <div className="h-56 -skew-x-6 overflow-hidden border border-[#d9cdbb] bg-[#eee7dc] sm:h-80 lg:h-[390px]">
                  <Image
                    src="/images/hero-manufacturing-team.webp"
                    alt="Team of Indian men and women working with industrial sewing machines and fabrics in a modern uniform manufacturing facility"
                    width={896}
                    height={1200}
                    className="h-full w-full skew-x-6 scale-110 object-cover"
                  />
                </div>
                <div className="mt-8 h-56 -skew-x-6 overflow-hidden border border-[#d9cdbb] bg-[#eee7dc] sm:mt-12 sm:h-80 lg:mt-20 lg:h-[390px]">
                  <Image
                    src="/images/hero-garment-stitching.webp"
                    alt="Indian garment professional carefully stitching and finishing a tailored uniform"
                    width={896}
                    height={1200}
                    className="h-full w-full skew-x-6 scale-110 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 border-t border-[#ded5c8] pt-8 sm:mt-16 sm:gap-x-8 sm:gap-y-10 sm:pt-12 lg:mt-20 lg:grid-cols-4">
              <div>
                <p className="text-3xl font-bold tracking-tight text-[#a47d43] sm:text-5xl lg:text-6xl">
                  2025
                </p>
                <p className="mt-2.5 max-w-[180px] text-sm leading-6 text-[#544e46] sm:mt-4 sm:text-base sm:leading-7">
                  Year DIVOK was established
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-[#a47d43] sm:text-5xl lg:text-6xl">
                  ∞
                </p>
                <p className="mt-2.5 max-w-[180px] text-sm leading-6 text-[#544e46] sm:mt-4 sm:text-base sm:leading-7">
                  A growing range of uniform categories
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-[#a47d43] sm:text-5xl lg:text-6xl">
                  Kerala
                </p>
                <p className="mt-2.5 max-w-[180px] text-sm leading-6 text-[#544e46] sm:mt-4 sm:text-base sm:leading-7">
                  Service coverage across the state
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-[#a47d43] sm:text-5xl lg:text-6xl">
                  Custom
                </p>
                <p className="mt-2.5 max-w-[180px] text-sm leading-6 text-[#544e46] sm:mt-4 sm:text-base sm:leading-7">
                  Solutions for different identity needs
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="products"
          className="scroll-mt-16 bg-[#faf8f3] py-14 sm:py-20 lg:scroll-mt-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#7d5b29] sm:tracking-[0.35em]">
                  What We Offer
                </p>
                <h2 className="mt-3 text-3xl font-bold uppercase sm:mt-4 sm:text-4xl lg:text-5xl">
                  Our Collections
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#544e46] sm:text-base sm:leading-7">
                Explore uniform categories designed for different industries,
                workplaces and professional identities.
              </p>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3">
              {categories.map((category) => (
                <article
                  key={category.number}
                  className="group flex flex-col overflow-hidden border border-[#e5dccd] bg-white transition-colors hover:border-[#c9b798]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eee7dc]">
                    <Image
                      src={category.image}
                      alt={category.alt}
                      width={960}
                      height={720}
                      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
                    />
                    <span className="absolute left-3.5 top-3.5 border border-[#d8c7a9] bg-[#faf8f3]/95 px-3 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#7d5b29] sm:left-4 sm:top-4">
                      COLLECTION {category.number}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-bold uppercase tracking-tight text-[#28251f] sm:text-xl">
                      {category.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#544e46]">
                      {category.description}
                    </p>
                    <div className="mt-auto pt-5">
                      <a
                        href={getCategoryWhatsappUrl(category.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire about ${category.name} on WhatsApp`}
                        className="inline-flex min-h-[44px] w-full items-center justify-between rounded-sm border border-[#d9cebc] bg-[#faf8f3] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#28251f] transition-colors hover:border-[#28251f] hover:bg-[#28251f] hover:text-[#faf8f3]"
                      >
                        <span>Enquire on WhatsApp</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          className="scroll-mt-16 border-y border-[#e9e2d7] bg-white py-14 sm:py-20 lg:scroll-mt-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#7d5b29] sm:tracking-[0.35em]">
              Working With DIVOK
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-bold uppercase leading-tight sm:mt-4 sm:text-4xl lg:text-5xl">
              Your Uniform Journey Starts Here.
            </h2>

            <div className="mt-10 grid gap-8 sm:mt-12 md:grid-cols-3 lg:mt-14 lg:gap-10">
              <div className="border-t-2 border-[#a47d43] pt-5 sm:pt-7">
                <p className="text-3xl font-black text-[#a47d43] sm:text-4xl">
                  01
                </p>
                <h3 className="mt-4 text-lg font-bold uppercase text-[#28251f] sm:mt-5 sm:text-xl">
                  Share Your Requirement
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#544e46] sm:leading-7">
                  Tell us about your organization, uniform needs and
                  preferences.
                </p>
              </div>
              <div className="border-t-2 border-[#a47d43] pt-5 sm:pt-7">
                <p className="text-3xl font-black text-[#a47d43] sm:text-4xl">
                  02
                </p>
                <h3 className="mt-4 text-lg font-bold uppercase text-[#28251f] sm:mt-5 sm:text-xl">
                  Discuss Customization
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#544e46] sm:leading-7">
                  Discuss suitable styles, customization requirements and
                  details with our team.
                </p>
              </div>
              <div className="border-t-2 border-[#a47d43] pt-5 sm:pt-7">
                <p className="text-3xl font-black text-[#a47d43] sm:text-4xl">
                  03
                </p>
                <h3 className="mt-4 text-lg font-bold uppercase text-[#28251f] sm:mt-5 sm:text-xl">
                  Connect With DIVOK
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#544e46] sm:leading-7">
                  Contact our team directly to discuss the next steps for your
                  requirement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="scroll-mt-16 bg-[#8f6a33] px-4 py-12 text-[#faf8f3] sm:px-6 sm:py-16 lg:scroll-mt-20 lg:px-10 lg:py-20"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 lg:flex-row lg:items-center lg:gap-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#faf8f3]">
                Let&apos;s Work Together
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black uppercase leading-tight sm:mt-4 sm:text-4xl lg:text-5xl">
                Let&apos;s Find Your Uniform Solution.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#faf8f3]/95 sm:text-base">
                Based in Perinthalmanna, Malappuram with service coverage across
                Kerala. Reach our team directly for custom uniform enquiries.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a
                href={WHATSAPP_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#faf8f3] px-7 py-3.5 text-xs font-black uppercase tracking-wider text-[#28251f] transition-colors hover:bg-[#28251f] hover:text-[#faf8f3]"
              >
                Enquire on WhatsApp <span aria-hidden="true">→</span>
              </a>
              <a
                href="tel:+917559819011"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center rounded-sm border border-[#faf8f3]/80 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#faf8f3] transition-colors hover:bg-[#28251f] hover:border-[#28251f]"
              >
                Call +91 75598 19011
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#e5dac9] bg-[#f5f0e7] px-4 py-12 text-[#28251f] sm:px-6 sm:py-16 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <a
              href="#home"
              className="inline-flex min-h-[44px] items-center text-2xl font-black tracking-[0.22em] sm:text-3xl sm:tracking-[0.24em]"
            >
              DIVOK<span className="text-[#a47d43]">.</span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-6 text-[#544e46]">
              Professional uniform solutions for individuals, institutions and
              businesses.
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#7d5b29]">
              Your Identity. Your Uniform.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#7d5b29]">
              Quick Links
            </h2>
            <ul className="mt-3 flex flex-col">
              <li>
                <a
                  href="#home"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-[#3d3830] transition-colors hover:text-[#7d5b29]"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-[#3d3830] transition-colors hover:text-[#7d5b29]"
                >
                  Collections
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-[#3d3830] transition-colors hover:text-[#7d5b29]"
                >
                  About DIVOK
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-[#3d3830] transition-colors hover:text-[#7d5b29]"
                >
                  Our Approach
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#7d5b29]">
              Contact Us
            </h2>
            <div className="mt-3 flex flex-col text-sm leading-6 text-[#3d3830]">
              <p className="py-2">Perinthalmanna, Malappuram, Kerala, India</p>
              <a
                href="tel:+917559819011"
                className="inline-flex min-h-[44px] items-center transition-colors hover:text-[#7d5b29]"
              >
                +91 75598 19011
              </a>
              <a
                href="mailto:divokofficial755@gmail.com"
                className="inline-flex min-h-[44px] items-center break-all transition-colors hover:text-[#7d5b29]"
              >
                divokofficial755@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#7d5b29]">
              Connect With DIVOK
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#544e46]">
              Have a uniform requirement? Talk directly with our team.
            </p>
            <div className="mt-2 flex flex-col items-start text-sm font-semibold">
              <a
                href={WHATSAPP_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[#7d5b29] transition-colors hover:text-[#28251f]"
              >
                WhatsApp Enquiry <span aria-hidden="true">↗</span>
              </a>
              <a
                href="https://www.instagram.com/di__vok/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[#7d5b29] transition-colors hover:text-[#28251f]"
              >
                Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-3 border-t border-[#ded5c8] pt-6 text-xs text-[#544e46] sm:mt-12 sm:flex-row">
          <p>© 2026 DIVOK. All rights reserved.</p>
          <p>Professional Uniform Solutions · Kerala, India</p>
        </div>
      </footer>
    </div>
  );
}
