import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Emergency Repair",
    description: "Fast 24/7 fixes to restore safety, power, and peace.",
    price: "$15",
    image: "/images/Service-1.png",
  },
  {
    title: "Residential",
    description: "Safe, reliable home wiring and maintenance service.",
    price: "$20",
    image: "/images/Service-2.png",
  },
  {
    title: "Commercial",
    description: "Power solutions to keep your business running strong.",
    price: "$35",
    image: "/images/Service-3.png",
  },
  {
    title: "LED Installation",
    description: "Bright, efficient lighting upgrades for any space.",
    price: "$8",
    image: "/images/Service-4.png",
  },
  {
    title: "Panel Upgrade",
    description: "Boost capacity and safety with modern panels.",
    price: "$25",
    image: "/images/Service-5.png",
  },
  {
    title: "EV Stations",
    description: "Convenient EV charger installs for home or work.",
    price: "$40",
    image: "/images/Service-6.png",
  },
];

const projects = [
  { category: "Residential", title: "Complete Home Rewiring" },
  { category: "Emergency", title: "Emergency Panel Repair" },
  { category: "Commercial", title: "Restaurant Kitchen Electrical" },
  { category: "Residential", title: "EV Station Install" },
];

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <About />
      <Features />
      <Projects />
      <Emergency />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-4 md:px-10 md:py-5">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/Logo-2.svg"
            alt="BNT Electrical Solutions"
            width={181}
            height={25}
            className="h-8 w-auto md:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {["Home", "About", "Services", "Projects", "Careers", "Contact"].map(
            (item) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-sm font-medium text-white transition-colors hover:text-[#eb6029]"
              >
                {item}
              </Link>
            ),
          )}
        </nav>

        <Link
          href="#"
          className="rounded-none bg-[#eb6029] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#dc441a]"
        >
          Get Free Quote
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      className="relative flex min-h-[600px] items-center bg-cover bg-center md:min-h-[700px]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(22, 20, 18, 0.9), rgba(22, 20, 18, 0.9)), url('https://websitedemos.net/electrician-company-04/wp-content/uploads/sites/1546/2025/08/5437.jpg')",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 px-4 py-32 md:flex-row md:px-10 md:py-48">
        <div className="flex flex-col gap-3 md:w-1/2">
          <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
            24/7 Emergency Service Available
          </span>
          <h1 className="font-heading text-4xl leading-tight text-white md:text-5xl lg:text-6xl">
            Professional Electrical Services.
          </h1>
          <p className="mt-2 max-w-lg text-base leading-relaxed text-[#e2d7cc]">
            From emergency repairs to complete rewiring, our certified
            electricians deliver safe, reliable, and affordable electrical
            solutions for your home and business.
          </p>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-[#eb6029] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#dc441a]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 320 512"
                fill="currentColor"
              >
                <path d="M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z" />
              </svg>
              Book a Service
            </Link>
            <Link
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 border border-white px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#161412]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 512 512"
                fill="currentColor"
              >
                <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
              </svg>
              (555) 123-4567
            </Link>
          </div>
        </div>
        <div className="hidden md:block md:w-1/2">
          <Image
            src="/images/Hero-Image.png"
            alt="Electrician at work"
            width={505}
            height={695}
            className="h-auto w-full max-w-[505px] object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-[#f6f2ee] px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 max-w-lg">
          <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
            What We Offer
          </span>
          <h2 className="mt-2 font-heading text-3xl leading-tight text-[#221e1b] md:text-4xl lg:text-5xl">
            Comprehensive Electrical Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#48413b]">
            From emergency repairs to complete installations, we provide
            reliable electrical solutions for residential and commercial
            properties.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="group flex flex-col">
              <div className="overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={387}
                  height={280}
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-5 bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center bg-[#eb6029]">
                    <svg
                      className="h-5 w-5 text-white"
                      viewBox="0 0 320 512"
                      fill="currentColor"
                    >
                      <path d="M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z" />
                    </svg>
                  </span>
                  <h5 className="font-heading text-lg font-semibold text-[#221e1b]">
                    {service.title}
                  </h5>
                </div>
                <p className="text-sm leading-relaxed text-[#48413b]">
                  {service.description}
                </p>
                <Link
                  href="#"
                  className="text-xs font-medium uppercase tracking-[1px] text-[#eb6029] underline underline-offset-2 transition-colors hover:text-[#dc441a]"
                >
                  Starts From {service.price}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="bg-white px-4 py-20 md:px-10 md:py-24">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 md:flex-row">
        <div className="md:w-1/2">
          <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
            Who We Are
          </span>
          <h2 className="mt-2 font-heading text-3xl leading-tight text-[#221e1b] md:text-4xl">
            Your Trusted Local Electrical Experts
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#48413b]">
            With over 15 years of experience serving the greater metro area,
            BNT Electrical Solutions has built a reputation for excellence,
            safety, and reliability. Our team of certified electricians is
            committed to delivering high-quality electrical solutions for homes
            and businesses. Every project is backed by our comprehensive warranty
            and satisfaction guarantee.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Licensed Electrical Contractors",
              "NECA Member Company",
              "BBB A+ Rating",
              "OSHA Safety Trained",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <svg
                  className="h-5 w-5 shrink-0 text-[#eb6029]"
                  viewBox="0 0 512 512"
                  fill="currentColor"
                >
                  <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z" />
                </svg>
                <span className="text-sm text-[#48413b]">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-4 md:w-1/2">
          <div className="flex flex-col gap-4">
            <Image
              src="/images/About-Img-1.png"
              alt="Electrician working"
              width={285}
              height={320}
              className="h-auto w-full object-cover"
            />
            <div className="bg-[#eb6029] p-5 text-white">
              <h6 className="font-heading text-2xl font-semibold">
                15+ Years
              </h6>
              <div className="mt-3 flex items-center gap-2">
                {["Pic-1.png", "Pic-3.png", "Pic2.png"].map((pic) => (
                  <Image
                    key={pic}
                    src={`/images/${pic}`}
                    alt="Team member"
                    width={60}
                    height={60}
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <p className="mt-2 text-sm">We are growing with happy clients</p>
            </div>
          </div>
          <div className="hidden md:block">
            <Image
              src="/images/About-Img-2.png"
              alt="Electrician"
              width={285}
              height={597}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      title: "Fully Licensed",
      icon: (
        <svg viewBox="0 0 512 512" fill="currentColor">
          <path d="M458.622 255.92l45.985-45.005c13.708-12.977 7.316-36.039-10.664-40.339l-62.65-15.99 17.661-62.015c4.991-17.838-11.829-34.663-29.661-29.671l-61.994 17.667-15.984-62.671C337.085.197 313.765-6.276 300.99 7.228L256 53.57 211.011 7.229c-12.63-13.351-36.047-7.234-40.325 10.668l-15.984 62.671-61.995-17.667C74.87 57.907 58.056 74.738 63.046 92.572l17.661 62.015-62.65 15.99C.069 174.878-6.31 197.944 7.392 210.915l45.985 45.005-45.985 45.004c-13.708 12.977-7.316 36.039 10.664 40.339l62.65 15.99-17.661 62.015c-4.991 17.838 11.829 34.663 29.661 29.671l61.994-17.667 15.984 62.671c4.439 18.575 27.696 24.018 40.325 10.668L256 458.61l44.989 46.001c12.5 13.488 35.987 7.486 40.325-10.668l15.984-62.671 61.994 17.667c17.836 4.994 34.651-11.837 29.661-29.671l-17.661-62.015 62.65-15.99c17.987-4.302 24.366-27.367 10.664-40.339l-45.984-45.004z" />
        </svg>
      ),
    },
    {
      title: "Certified Expert",
      icon: (
        <svg viewBox="0 0 448 512" fill="currentColor">
          <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm95.8 32.6L272 480l-32-136 32-56h-96l32 56-32 136-47.8-191.4C56.9 292 0 350.3 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-72.1-56.9-130.4-128.2-133.8z" />
        </svg>
      ),
    },
    {
      title: "Transparent Pricing",
      icon: (
        <svg viewBox="0 0 288 512" fill="currentColor">
          <path d="M209.2 233.4l-108-31.6C88.7 198.2 80 186.5 80 173.5c0-16.3 13.2-29.5 29.5-29.5h66.3c12.2 0 24.2 3.7 34.2 10.5 6.1 4.1 14.3 3.1 19.5-2l34.8-34c7.1-6.9 6.1-18.4-1.8-24.5C238 74.8 207.4 64.1 176 64V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48h-2.5C45.8 64-5.4 118.7.5 183.6c4.2 46.1 39.4 83.6 83.8 96.6l102.5 30c12.5 3.7 21.2 15.3 21.2 28.3 0 16.3-13.2 29.5-29.5 29.5h-66.3C100 368 88 364.3 78 357.5c-6.1-4.1-14.3-3.1-19.5 2l-34.8 34c-7.1 6.9-6.1 18.4 1.8 24.5 24.5 19.2 55.1 29.9 86.5 30v48c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16v-48.2c46.6-.9 90.3-28.6 105.7-72.7 21.5-61.6-14.6-124.8-72.5-141.7z" />
        </svg>
      ),
    },
    {
      title: "100% Satisfaction",
      icon: (
        <svg viewBox="0 0 576 512" fill="currentColor">
          <path d="M570.69,236.27,512,184.44V48a16,16,0,0,0-16-16H432a16,16,0,0,0-16,16V99.67L314.78,10.3C308.5,4.61,296.53,0,288,0s-20.46,4.61-26.74,10.3l-256,226A18.27,18.27,0,0,0,0,248.2a18.64,18.64,0,0,0,4.09,10.71L25.5,282.7a21.14,21.14,0,0,0,12,5.3,21.67,21.67,0,0,0,10.69-4.11l15.9-14V480a32,32,0,0,0,32,32H480a32,32,0,0,0,32-32V269.88l15.91,14A21.94,21.94,0,0,0,538.63,288a20.89,20.89,0,0,0,11.87-5.31l21.41-23.81A21.64,21.64,0,0,0,576,248.19,21,21,0,0,0,570.69,236.27ZM288,176a64,64,0,1,1-64,64A64,64,0,0,1,288,176ZM400,448H176a16,16,0,0,1-16-16,96,96,0,0,1,96-96h64a96,96,0,0,1,96,96A16,16,0,0,1,400,448Z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-[#161412] px-4 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#eb6029] p-3.5 text-white">
                {feature.icon}
              </span>
              <h6 className="font-heading text-base font-semibold text-white">
                {feature.title}
              </h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="bg-white px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 max-w-lg">
          <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
            Our Work
          </span>
          <h2 className="mt-2 font-heading text-3xl leading-tight text-[#221e1b] md:text-4xl lg:text-5xl">
            Our Recent Projects
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#48413b]">
            Take a look at some of our recent electrical projects. From
            emergency repairs to complete installations.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative flex min-h-[320px] items-end bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%)",
              }}
            >
              <div className="bg-[#f6f2ee] p-6 w-full">
                <span className="font-heading text-xs font-medium uppercase tracking-[2px] text-[#eb6029]">
                  {project.category}
                </span>
                <h4 className="mt-1 font-heading text-lg font-semibold text-[#221e1b]">
                  {project.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Emergency() {
  return (
    <section className="bg-[#f6f2ee] px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="lg:w-1/2">
            <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
              EMERGENCY SERVICE
            </span>
            <h2 className="mt-2 font-heading text-3xl leading-tight text-[#221e1b] md:text-4xl">
              Electrical Emergency? We&apos;re Here 24/7
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#48413b]">
              Power outages, sparking outlets, electrical fires, or any other
              electrical emergency? Our licensed electricians are standing by to
              help you right now.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "24/7 Availability",
                  desc: "Available every day, every hour of the year",
                  icon: (
                    <svg viewBox="0 0 512 512" fill="currentColor">
                      <path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z" />
                    </svg>
                  ),
                },
                {
                  title: "Rapid Response",
                  desc: "On-site within 60 minutes or less",
                  icon: (
                    <svg viewBox="0 0 640 512" fill="currentColor">
                      <path d="M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H112C85.5 0 64 21.5 64 48v48H8c-4.4 0-8 3.6-8 8v16c0 4.4 3.6 8 8 8h272c4.4 0 8 3.6 8 8v16c0 4.4-3.6 8-8 8H40c-4.4 0-8 3.6-8 8v16c0 4.4 3.6 8 8 8h208c4.4 0 8 3.6 8 8v16c0 4.4-3.6 8-8 8H8c-4.4 0-8 3.6-8 8v16c0 4.4 3.6 8 8 8h208c4.4 0 8 3.6 8 8v16c0 4.4-3.6 8-8 8H64v128c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z" />
                    </svg>
                  ),
                },
                {
                  title: "Safety First",
                  desc: "Licensed & insured emergency technicians",
                  icon: (
                    <svg viewBox="0 0 576 512" fill="currentColor">
                      <path d="M0 80v352c0 26.5 21.5 48 48 48h48V32H48C21.5 32 0 53.5 0 80zm128 400h320V32H128v448zm64-248c0-4.4 3.6-8 8-8h56v-56c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v56h56c4.4 0 8 3.6 8 8v48c0 4.4-3.6 8-8 8h-56v56c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8v-56h-56c-4.4 0-8-3.6-8-8v-48zM528 32h-48v448h48c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48z" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center bg-[#eb6029] p-4 text-white">
                    {item.icon}
                  </span>
                  <h5 className="mt-4 font-heading text-base font-semibold text-[#221e1b]">
                    {item.title}
                  </h5>
                  <p className="mt-1 text-sm text-[#48413b]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#161412] p-8 text-center lg:w-1/2 lg:self-start">
            <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
              Emergency Hotline. Call Now.
            </span>
            <h2 className="mt-2 font-heading text-3xl text-white md:text-4xl">
              (555) 123-4567
            </h2>
            <p className="mt-4 text-sm text-[#e2d7cc]">
              Don&apos;t wait - electrical emergencies can be dangerous. Call
              us immediately!
            </p>
            <Link
              href="#"
              className="mt-6 inline-flex items-center gap-2 bg-[#eb6029] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#dc441a]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 320 512"
                fill="currentColor"
              >
                <path d="M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z" />
              </svg>
              Get My Free Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-white px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-lg">
            <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
              Client Reviews
            </span>
            <h2 className="mt-2 font-heading text-3xl leading-tight text-[#221e1b] md:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#48413b]">
              Don&apos;t just take our word for it. Here&apos;s what our
              satisfied customers have to say about our electrical services.
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 border border-[#221e1b] px-5 py-2.5 text-sm font-medium text-[#221e1b] transition-colors hover:bg-[#221e1b] hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 488 512" fill="currentColor">
              <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" />
            </svg>
            Read More Reviews
          </Link>
        </div>

        <div className="mt-12 bg-[#f6f2ee] p-8 md:p-12">
          <h4 className="font-heading text-xl font-semibold text-[#221e1b] md:text-2xl">
            &ldquo;Reliable Services&rdquo;
          </h4>
          <p className="mt-3 text-base leading-relaxed text-[#48413b]">
            BNT Electrical handled our office lighting upgrade. They recommended
            energy-efficient LED solutions that have already reduced our
            electricity bills significantly.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Image
              src="/images/Testimonail.png"
              alt="David Thompson"
              width={70}
              height={70}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <h6 className="font-heading text-sm font-semibold text-[#221e1b]">
                David Thompson
              </h6>
              <span className="text-xs text-[#48413b]">Residential</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="bg-[#161412] px-4 py-20 text-center md:px-10 md:py-24">
      <div className="mx-auto max-w-[700px]">
        <span className="font-heading text-sm font-medium uppercase tracking-[2px] text-[#eb6029]">
          Ready to get started?
        </span>
        <h2 className="mt-2 font-heading text-3xl leading-tight text-white md:text-4xl">
          Get Your Free Electrical Quote Today
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#e2d7cc]">
          Contact us for a free consultation and quote. We&apos;re here to help
          with all your electrical needs.
        </p>
        <Link
          href="#"
          className="mt-8 inline-flex items-center gap-2 bg-[#eb6029] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#dc441a]"
        >
          <svg className="h-4 w-4" viewBox="0 0 320 512" fill="currentColor">
            <path d="M296 160H180.6l42.6-129.8C227.2 15 215.7 0 200 0H56C44 0 33.8 8.9 32.2 20.8l-32 240C-1.7 275.2 9.5 288 24 288h118.7L96.6 482.5c-3.6 15.2 8 29.5 23.3 29.5 8.4 0 16.4-4.4 20.8-12l176-304c9.3-15.9-2.2-36-20.7-36z" />
          </svg>
          Get My Free Quote
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#161412] border-t border-[#48413b]/30">
      <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-10 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/images/Logo-2.svg"
              alt="BNT Electrical Solutions"
              width={181}
              height={25}
              className="h-8 w-auto"
            />
            <p className="mt-4 pr-8 text-sm leading-relaxed text-[#e2d7cc]">
              Licensed, insured, and trusted since 2008.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                {
                  label: "Facebook",
                  path: "M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z",
                },
                {
                  label: "Instagram",
                  path: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
                },
                {
                  label: "YouTube",
                  path: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z",
                },
                {
                  label: "X (Twitter)",
                  path: "M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z",
                },
              ].map((social) => (
                <Link
                  key={social.label}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center bg-[#221e1b] text-white transition-colors hover:bg-[#eb6029]"
                  aria-label={social.label}
                >
                  <svg className="h-4 w-4" viewBox="0 0 512 512" fill="currentColor">
                    <path d={social.path} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden sm:block">
            <h5 className="font-heading text-base font-semibold text-white">
              Our Services
            </h5>
            <ul className="mt-4 space-y-2">
              {[
                "Emergency Repairs",
                "Residential Electrical",
                "Commercial Services",
                "Panel Upgrades",
                "LED Lighting",
                "EV Charging",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-[#e2d7cc] transition-colors hover:text-[#eb6029]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-heading text-base font-semibold text-white">
              Quick Links
            </h5>
            <ul className="mt-4 space-y-2">
              {[
                "Home",
                "About",
                "Services",
                "Projects",
                "Careers",
                "Testimonials",
                "Blogs",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-sm text-[#e2d7cc] transition-colors hover:text-[#eb6029]"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-heading text-base font-semibold text-white">
              Contact Us
            </h5>
            <div className="mt-4 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#eb6029]">
                  <svg
                    className="h-4 w-4 text-white"
                    viewBox="0 0 512 512"
                    fill="currentColor"
                  >
                    <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
                  </svg>
                </span>
                <div>
                  <h6 className="font-heading text-xs font-semibold text-white">
                    Call us
                  </h6>
                  <p className="text-sm text-[#e2d7cc]">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#eb6029]">
                  <svg
                    className="h-4 w-4 text-white"
                    viewBox="0 0 512 512"
                    fill="currentColor"
                  >
                    <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
                  </svg>
                </span>
                <div>
                  <h6 className="font-heading text-xs font-semibold text-white">
                    Send Email
                  </h6>
                  <p className="text-sm text-[#e2d7cc]">info@bntelectrical.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#eb6029]">
                  <svg
                    className="h-4 w-4 text-white"
                    viewBox="0 0 512 512"
                    fill="currentColor"
                  >
                    <path d="M444.52 3.52L28.74 195.42c-47.97 22.39-31.98 92.75 19.19 92.75h175.91v175.91c0 51.17 70.36 67.17 92.75 19.19l191.9-415.78c15.99-38.39-25.59-79.97-63.97-63.97z" />
                  </svg>
                </span>
                <div>
                  <h6 className="font-heading text-xs font-semibold text-white">
                    Address
                  </h6>
                  <p className="text-sm text-[#e2d7cc]">
                    45 Main Street, Suite 200
                    <br />
                    Dallas, TX 75201
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#48413b]/30">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row md:px-10">
          <p className="text-sm text-[#e2d7cc]">
            &copy; {new Date().getFullYear()} BNT Electrical Solutions. All
            rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-[#e2d7cc]">
            <Link href="#" className="transition-colors hover:text-[#eb6029]">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-[#eb6029]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
