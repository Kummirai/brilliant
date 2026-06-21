"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const serviceCategories = [
  {
    title: "Commercial & Industrial",
    items: ["Industrial Maintenance", "Office Power Outfits", "Emergency Repairs"],
    image: "/images/Service-3.png",
    icon: (
      <path d="M448 0H64C28.7 0 0 28.7 0 64v416c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64zm0 464c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V80c0-8.8 7.2-16 16-16h352c8.8 0 16 7.2 16 16v384zM96 128c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32h-64c-17.7 0-32 14.3-32 32v32zm192 0c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32h-64c-17.7 0-32 14.3-32 32v32zM96 256c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32v-32c0-17.7-14.3-32-32-32h-64c-17.7 0-32 14.3-32 32v32zm192 0c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32v-32c0-17.7-14.3-32-32-32h-64c-17.7 0-32 14.3-32 32v32zm-80 160c0-17.7-14.3-32-32-32h-64c-17.7 0-32 14.3-32 32v32c0 17.7 14.3 32 32 32h64c17.7 0 32-14.3 32-32v-32z" />
    ),
  },
  {
    title: "Residential Services",
    items: ["New Builds & Renovations", "Light Fitting Installation", "Safety Inspections", "DB Board Upgrades", "COC"],
    image: "/images/Service-2.png",
    icon: (
      <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.85 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.65-16.93z" />
    ),
  },
  {
    title: "Renewable Energy",
    items: ["Solar Panel Installation", "Inverter & Battery Systems"],
    image: "/images/Service-6.png",
    icon: (
      <path d="M256 8c-44.3 0-85.4 14.2-117.5 38.3L63.6 131.5c-3.6 3.6-3.6 9.4 0 13l45.3 45.3c3.6 3.6 9.4 3.6 13 0l22.8-22.8c3.6-3.6 3.6-9.4 0-13l-8.3-8.3 22.8-22.8 57.1-57.1c20.3-20.3 48.6-30.8 78.2-28.3 53.7 4.5 97.1 46.9 102.1 100.5 3.5 37.6-9.5 72-33.8 97.1L340.5 284l-45.3 45.3c-3.6 3.6-9.4 3.6-13 0l-22.6-22.6c-3.6-3.6-9.4-3.6-13 0L157 375.6c-3.6 3.6-3.6 9.4 0 13l22.8 22.8c3.6 3.6 9.4 3.6 13 0l22.8-22.8c3.6-3.6 3.6-9.4 0-13l-8.3-8.3 22.8-22.8 89.7-89.7c37.1-37.1 56.6-87.7 50.2-142.2-7.4-63.9-59.1-115.5-123-122.9C293.9 9.7 275.2 8 256 8zm-9.9 400.9l-67.9 67.9c-3.6 3.6-3.6 9.4 0 13l45.3 45.3c3.6 3.6 9.4 3.6 13 0l22.8-22.8c3.6-3.6 3.6-9.4 0-13l-8.3-8.3 22.8-22.8 22.8-22.8c3.6-3.6 3.6-9.4 0-13l-45.3-45.3c-3.5-3.6-9.3-3.6-12.9 0z" />
    ),
  },
];

const projects = [
  {
    category: "Residential",
    title: "Complete Home Rewiring",
    image:
      "/project%20images/male-electrician-working-electrical-panel-male-electrician-overalls.jpg",
  },
  {
    category: "Emergency",
    title: "Emergency Panel Repair",
    image:
      "/project%20images/man-electrical-technician-working-switchboard-with-fuses.jpg",
  },
  {
    category: "Commercial",
    title: "Restaurant Kitchen Electrical",
    image: "/project%20images/ikaze-apartement-w3LKLnT9_0U-unsplash.jpg",
  },
  {
    category: "Residential",
    title: "EV Station Install",
    image: "/project%20images/steffen-lemmerzahl-fu3iLPBe964-unsplash.jpg",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <About />
      <Trust />
      <Features />
      <Projects />
      <Emergency />
      <Testimonials />
      <Contact />
      <CTA />
      <Footer />
    </>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
            <rect x="0" y="0" width="36" height="36" rx="4" fill="#FFB800" />
            <path d="M20 4L12 20H18L16 32L28 14H22L24 4H20Z" fill="white" />
          </svg>
          <h1 className="font-heading text-sm font-semibold leading-tight tracking-[2px] text-white">
            ELECTRICAL
            <br />
            SOLUTIONS
          </h1>
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="#contact"
            className="hidden border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-black lg:inline-flex"
          >
            Get Free Quote
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="flex flex-col gap-1 lg:hidden"
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 w-5 bg-white transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-5 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-5 bg-white transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/95 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-2 px-6 py-6">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      className="relative flex min-h-[500px] items-center bg-cover bg-center md:min-h-[700px]"
      style={{
        backgroundImage: "url(/images/5437.jpg)",
      }}
    >
      <div className="absolute inset-0 bg-black/90" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 px-6 py-36 md:flex-row md:gap-14 md:px-10 md:py-48">
        <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left md:w-1/2">
          <span className="text-xs font-medium uppercase tracking-[3px] text-[#FFB800]">
            24/7 Emergency Service Available
          </span>
          <div className="h-px w-12 bg-[#FFB800] md:mx-0" />
          <h1 className="text-[clamp(40px,5vw,64px)] font-normal leading-none tracking-[-0.02em] text-white">
            <span className="font-light">Professional</span>{" "}
            <span className="font-bold text-[#FFB800]">Electrical</span>{" "}
            <span className="font-normal">Services.</span>
          </h1>
          <p className="max-w-lg text-base leading-relaxed text-white/60 md:mx-0">
            From emergency repairs to complete rewiring, our certified
            electricians deliver safe, reliable, and affordable electrical
            solutions for your home and business.
          </p>
          <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row sm:items-start">
            <Link
              href="#"
              className="inline-flex items-center gap-2 bg-[#FFB800] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#E5A000]"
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
              href="https://wa.me/27762802545"
              className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 512 512"
                fill="currentColor"
              >
                <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
              </svg>
              +27 76 280 2545
            </Link>
          </div>
        </div>
        <div className="md:w-1/2">
          <div className="relative mx-auto max-w-[380px] md:max-w-[505px]">
            <Image
              src="/images/Hero-Image.png"
              alt="Electrician at work"
              width={505}
              height={695}
              className="h-auto w-full object-contain"
              priority
            />
            <div className="absolute bottom-[-2px] left-4 right-4 h-0.5 bg-[#FFB800]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="bg-[#F5F5F5] px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 mx-auto max-w-xl text-center">
          <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
            What We Offer
          </span>
          <div className="mx-auto mt-3 h-1 w-12 bg-[#FFB800]" />
          <h2 className="mt-5 text-3xl leading-tight text-black md:text-4xl lg:text-5xl">
            Comprehensive Electrical Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A0A0A0]">
            From emergency repairs to complete installations, we provide
            reliable electrical solutions for residential and commercial
            properties.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {serviceCategories.map((cat) => (
            <div
              key={cat.title}
              className="group flex flex-col bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 z-10 h-1 bg-[#FFB800]" />
                <Image
                  src={cat.image}
                  alt={cat.title}
                  width={387}
                  height={220}
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/70 to-transparent p-5 pt-12">
                  <div className="flex items-center gap-3">
                    <svg className="h-5 w-5 text-[#FFB800]" viewBox="0 0 512 512" fill="currentColor">
                      {cat.icon}
                    </svg>
                    <h3 className="text-lg font-medium text-white">
                      {cat.title}
                    </h3>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <ul className="flex-1 space-y-3">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#666]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFB800]/10">
                        <svg className="h-2.5 w-2.5 text-[#FFB800]" viewBox="0 0 512 512" fill="currentColor">
                          <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`https://wa.me/27762802545?text=${encodeURIComponent(`Hi, I'm interested in your ${cat.title} services. Can you provide a quote?`)}`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 border border-[#B0B0B0] px-5 py-2.5 text-sm font-medium text-black transition-colors hover:border-[#FFB800] hover:bg-[#FFB800] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 448 512" fill="currentColor">
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                  </svg>
                  Get Quote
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
    <section id="about" className="bg-white px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12 md:flex-row md:items-center">
        <div className="md:w-1/2">
          <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
            Who We Are
          </span>
          <div className="mt-3 h-1 w-12 bg-[#FFB800]" />
          <h2 className="mt-5 text-3xl leading-tight text-black md:text-4xl lg:text-5xl">
            Your Trusted Local Electrical Experts
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
            With over 15 years of experience serving the greater Gauteng area,
            BNT Electrical Solutions has built a reputation for excellence,
            safety, and reliability. Our team of certified electricians is
            committed to delivering high-quality electrical solutions for homes
            and businesses.
          </p>
          <div className="mt-8 border-l-2 border-[#FFB800] bg-[#F5F5F5] px-6 py-4">
            <p className="text-sm italic leading-relaxed text-[#666]">
              &ldquo;Every project is backed by our comprehensive warranty and
              satisfaction guarantee. We don&rsquo;t just fix electrical
              problems — we build lasting relationships with our clients.&rdquo;
            </p>
          </div>
          <ul className="mt-8 space-y-3">
            {[
              { label: "Licensed Electrical Contractors", desc: "Fully certified and insured" },
              { label: "NECA Member Company", desc: "National trade association member" },
              { label: "BBB A+ Rating", desc: "Accredited business since 2008" },
              { label: "OSHA Safety Trained", desc: "Rigorous safety standards" },
            ].map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFB800]/10">
                  <svg className="h-4 w-4 text-[#FFB800]" viewBox="0 0 512 512" fill="currentColor">
                    <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z" />
                  </svg>
                </span>
                <div>
                  <span className="text-sm font-medium text-black">{item.label}</span>
                  <p className="text-xs text-[#A0A0A0]">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4 md:w-1/2 md:flex-row">
          <div className="flex flex-1 flex-col gap-4">
            <div className="overflow-hidden">
              <Image
                src="/images/About-Img-1.png"
                alt="Electrician working"
                width={285}
                height={320}
                className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="bg-[#0A0A0A] p-6 text-white">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-[#FFB800]">15+</span>
                <span className="text-sm text-[#B0B0B0]">Years</span>
              </div>
              <p className="mt-2 text-sm text-[#B0B0B0]">
                We are growing with happy clients
              </p>
              <div className="mt-4 flex items-center gap-2">
                {["Pic-1.png", "Pic-3.png", "Pic2.png"].map((pic) => (
                  <Image
                    key={pic}
                    src={`/images/${pic}`}
                    alt="Team member"
                    width={40}
                    height={40}
                    className="h-9 w-9 rounded-full border-2 border-white object-cover"
                  />
                ))}
                <span className="ml-1 text-xs text-[#B0B0B0]">+200 clients</span>
              </div>
            </div>
          </div>
          <div className="flex-1">
            <div className="overflow-hidden h-full">
              <Image
                src="/images/About-Img-2.png"
                alt="Electrician"
                width={285}
                height={597}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="bg-[#F5F5F5] px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto flex max-w-[1200px] flex-col-reverse gap-12 md:flex-row md:items-center">
        <div className="md:w-1/2">
          <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
            Customers Trust Us
          </span>
          <div className="mt-3 h-1 w-12 bg-[#FFB800]" />
          <h2 className="mt-5 text-3xl leading-tight text-black md:text-4xl lg:text-5xl">
            Trusted by Hundreds of Clients
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
            We&rsquo;re proud of the relationships we&rsquo;ve built over the
            years — not just through the services we provide, but through the
            way we work. Our clients count on us not just for our technical
            skill, but for how we show up: honest, responsive, and committed to
            getting the job done right.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-[#E0E0E0] pt-8">
            <div>
              <span className="text-2xl font-bold text-[#FFB800]">500+</span>
              <p className="mt-1 text-xs text-[#A0A0A0]">Projects Completed</p>
            </div>
            <div>
              <span className="text-2xl font-bold text-[#FFB800]">98%</span>
              <p className="mt-1 text-xs text-[#A0A0A0]">Satisfaction Rate</p>
            </div>
            <div>
              <span className="text-2xl font-bold text-[#FFB800]">15+</span>
              <p className="mt-1 text-xs text-[#A0A0A0]">Years Experience</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/2">
          <div className="relative">
            <div className="absolute -bottom-2 -left-2 right-2 top-2 border border-[#FFB800]/30" />
            <div className="relative overflow-hidden">
              <Image
                src="/Why-Trust-Img.png"
                alt="Trusted electrician serving clients"
                width={600}
                height={500}
                className="h-auto w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {["Pic-1.png", "Pic-3.png", "Pic2.png"].map((pic) => (
                      <Image
                        key={pic}
                        src={`/images/${pic}`}
                        alt="Client"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-white">
                    Join 500+ happy clients
                  </span>
                </div>
              </div>
            </div>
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
        <svg className="h-8 w-8" viewBox="0 0 512 512" fill="currentColor">
          <path d="M458.622 255.92l45.985-45.005c13.708-12.977 7.316-36.039-10.664-40.339l-62.65-15.99 17.661-62.015c4.991-17.838-11.829-34.663-29.661-29.671l-61.994 17.667-15.984-62.671C337.085.197 313.765-6.276 300.99 7.228L256 53.57 211.011 7.229c-12.63-13.351-36.047-7.234-40.325 10.668l-15.984 62.671-61.995-17.667C74.87 57.907 58.056 74.738 63.046 92.572l17.661 62.015-62.65 15.99C.069 174.878-6.31 197.944 7.392 210.915l45.985 45.005-45.985 45.004c-13.708 12.977-7.316 36.039 10.664 40.339l62.65 15.99-17.661 62.015c-4.991 17.838 11.829 34.663 29.661 29.671l61.994-17.667 15.984 62.671c4.439 18.575 27.696 24.018 40.325 10.668L256 458.61l44.989 46.001c12.5 13.488 35.987 7.486 40.325-10.668l15.984-62.671 61.994 17.667c17.836 4.994 34.651-11.837 29.661-29.671l-17.661-62.015 62.65-15.99c17.987-4.302 24.366-27.367 10.664-40.339l-45.984-45.004z" />
        </svg>
      ),
    },
    {
      title: "Certified Expert",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 448 512" fill="currentColor">
          <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm95.8 32.6L272 480l-32-136 32-56h-96l32 56-32 136-47.8-191.4C56.9 292 0 350.3 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-72.1-56.9-130.4-128.2-133.8z" />
        </svg>
      ),
    },
    {
      title: "Transparent Pricing",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 288 512" fill="currentColor">
          <path d="M209.2 233.4l-108-31.6C88.7 198.2 80 186.5 80 173.5c0-16.3 13.2-29.5 29.5-29.5h66.3c12.2 0 24.2 3.7 34.2 10.5 6.1 4.1 14.3 3.1 19.5-2l34.8-34c7.1-6.9 6.1-18.4-1.8-24.5C238 74.8 207.4 64.1 176 64V16c0-8.8-7.2-16-16-16h-32c-8.8 0-16 7.2-16 16v48h-2.5C45.8 64-5.4 118.7.5 183.6c4.2 46.1 39.4 83.6 83.8 96.6l102.5 30c12.5 3.7 21.2 15.3 21.2 28.3 0 16.3-13.2 29.5-29.5 29.5h-66.3C100 368 88 364.3 78 357.5c-6.1-4.1-14.3-3.1-19.5 2l-34.8 34c-7.1 6.9-6.1 18.4 1.8 24.5 24.5 19.2 55.1 29.9 86.5 30v48c0 8.8 7.2 16 16 16h32c8.8 0 16-7.2 16-16v-48.2c46.6-.9 90.3-28.6 105.7-72.7 21.5-61.6-14.6-124.8-72.5-141.7z" />
        </svg>
      ),
    },
    {
      title: "100% Satisfaction",
      icon: (
        <svg className="h-8 w-8" viewBox="0 0 576 512" fill="currentColor">
          <path d="M570.69,236.27,512,184.44V48a16,16,0,0,0-16-16H432a16,16,0,0,0-16,16V99.67L314.78,10.3C308.5,4.61,296.53,0,288,0s-20.46,4.61-26.74,10.3l-256,226A18.27,18.27,0,0,0,0,248.2a18.64,18.64,0,0,0,4.09,10.71L25.5,282.7a21.14,21.14,0,0,0,12,5.3,21.67,21.67,0,0,0,10.69-4.11l15.9-14V480a32,32,0,0,0,32,32H480a32,32,0,0,0,32-32V269.88l15.91,14A21.94,21.94,0,0,0,538.63,288a20.89,20.89,0,0,0,11.87-5.31l21.41-23.81A21.64,21.64,0,0,0,576,248.19,21,21,0,0,0,570.69,236.27ZM288,176a64,64,0,1,1-64,64A64,64,0,0,1,288,176ZM400,448H176a16,16,0,0,1-16-16,96,96,0,0,1,96-96h64a96,96,0,0,1,96,96A16,16,0,0,1,400,448Z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="bg-black px-4 py-20 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
            Why Choose Us
          </span>
          <div className="mx-auto mt-3 h-1 w-12 bg-[#FFB800]" />
          <h2 className="mx-auto mt-5 max-w-xl text-3xl leading-tight text-white md:text-4xl">
            Built on Trust, Powered by Excellence
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex flex-col items-center gap-4 border border-white/10 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#FFB800]/50"
            >
              <span className="flex h-16 w-16 items-center justify-center text-[#FFB800] transition-colors duration-300">
                {feature.icon}
              </span>
              <h6 className="text-base font-medium text-white">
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
    <section id="projects" className="bg-[#F5F5F5] px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-14 mx-auto max-w-xl text-center">
          <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
            Our Work
          </span>
          <div className="mx-auto mt-3 h-1 w-12 bg-[#FFB800]" />
          <h2 className="mt-5 text-3xl leading-tight text-black md:text-4xl lg:text-5xl">
            Our Recent Projects
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A0A0A0]">
            Take a look at some of our recent electrical projects. From
            emergency repairs to complete installations.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={338}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 z-20 inline-block bg-[#FFB800] px-3 py-1 text-[10px] font-medium uppercase tracking-[2px] text-white">
                  {project.category}
                </span>
              </div>
              <div className="relative border-t-4 border-[#FFB800] p-6">
                <h4 className="text-lg font-medium text-black">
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
  const emergencyFeatures = [
    {
      title: "24/7 Availability",
      desc: "Available every day, every hour of the year",
      icon: (
        <path d="M256,8C119,8,8,119,8,256S119,504,256,504,504,393,504,256,393,8,256,8Zm92.49,313h0l-20,25a16,16,0,0,1-22.49,2.5h0l-67-49.72a40,40,0,0,1-15-31.23V112a16,16,0,0,1,16-16h32a16,16,0,0,1,16,16V256l58,42.5A16,16,0,0,1,348.49,321Z" />
      ),
    },
    {
      title: "Rapid Response",
      desc: "On-site within 60 minutes or less",
      icon: (
        <path d="M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H112C85.5 0 64 21.5 64 48v48H8c-4.4 0-8 3.6-8 8v16c0 4.4 3.6 8 8 8h272c4.4 0 8 3.6 8 8v16c0 4.4-3.6 8-8 8H40c-4.4 0-8 3.6-8 8v16c0 4.4 3.6 8 8 8h208c4.4 0 8 3.6 8 8v16c0 4.4-3.6 8-8 8H8c-4.4 0-8 3.6-8 8v16c0 4.4 3.6 8 8 8h208c4.4 0 8 3.6 8 8v16c0 4.4-3.6 8-8 8H64v128c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z" />
      ),
    },
    {
      title: "Safety First",
      desc: "Licensed & insured emergency technicians",
      icon: (
        <path d="M0 80v352c0 26.5 21.5 48 48 48h48V32H48C21.5 32 0 53.5 0 80zm128 400h320V32H128v448zm64-248c0-4.4 3.6-8 8-8h56v-56c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v56h56c4.4 0 8 3.6 8 8v48c0 4.4-3.6 8-8 8h-56v56c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8v-56h-56c-4.4 0-8-3.6-8-8v-48zM528 32h-48v448h48c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48z" />
      ),
    },
  ];

  return (
    <section id="emergency" className="bg-[#F5F5F5] px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="lg:w-1/2">
            <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
              Emergency Service
            </span>
            <div className="mt-3 h-1 w-12 bg-[#FFB800]" />
            <h2 className="mt-5 text-3xl leading-tight text-black md:text-4xl lg:text-5xl">
              Electrical Emergency? <span className="text-[#FFB800]">We&apos;re Here 24/7</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A0A0A0]">
              Power outages, sparking outlets, electrical fires, or any other
              electrical emergency? Our licensed electricians are standing by to
              help you right now.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {emergencyFeatures.map((item) => (
                <div key={item.title} className="border border-[#E0E0E0] bg-white p-5 text-center transition-colors hover:border-[#FFB800]">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center">
                    <svg className="h-6 w-6 text-[#FFB800]" viewBox="0 0 512 512" fill="currentColor">
                      {item.icon}
                    </svg>
                  </span>
                  <h5 className="mt-3 text-sm font-medium text-black">
                    {item.title}
                  </h5>
                  <p className="mt-1 text-xs text-[#A0A0A0]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 lg:self-stretch">
            <div className="flex h-full flex-col justify-center bg-[#0A0A0A] p-8 text-center md:p-10">
              <span className="text-xs font-medium uppercase tracking-[3px] text-[#FFB800]">
                Emergency Hotline
              </span>
              <div className="mx-auto mt-4 h-px w-8 bg-[#FFB800]" />
              <a
                href="tel:+27762802545"
                className="mt-6 block text-3xl font-bold tracking-tight text-white transition-colors hover:text-[#FFB800] md:text-4xl"
              >
                +27 76 280 2545
              </a>
              <p className="mt-4 text-sm text-[#B0B0B0]">
                Don&apos;t wait — electrical emergencies can be dangerous. Call us
                immediately!
              </p>
              <Link
                href="https://wa.me/27762802545"
                className="mt-8 inline-flex items-center justify-center gap-2 border border-[#FFB800] px-6 py-3 text-sm font-medium text-[#FFB800] transition-colors hover:bg-[#FFB800] hover:text-[#0A0A0A]"
              >
                <svg className="h-4 w-4" viewBox="0 0 448 512" fill="currentColor">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                </svg>
                Get My Free Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="bg-white px-4 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-lg">
            <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
              Client Reviews
            </span>
            <div className="mt-3 h-1 w-12 bg-[#FFB800]" />
            <h2 className="mt-5 text-3xl leading-tight text-black md:text-4xl lg:text-5xl">
              What Our Customers Say
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A0A0A0]">
              Don&apos;t just take our word for it. Here&apos;s what our
              satisfied customers have to say about our electrical services.
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-2 border border-[#B0B0B0] px-5 py-2.5 text-sm font-medium text-black transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <svg className="h-4 w-4" viewBox="0 0 488 512" fill="currentColor">
              <path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" />
            </svg>
            Read More Reviews
          </Link>
        </div>

        <div className="mt-12 border-l-4 border-[#FFB800] bg-[#F5F5F5] p-8 md:p-10">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="h-4 w-4 text-[#FFB800]" viewBox="0 0 576 512" fill="currentColor">
                <path d="M259.3 17.8L194 150.2 47.9 171.5c-26.2 3.8-36.7 36.1-17.7 54.6l105.7 103-25 145.5c-4.5 26.3 23.2 46 46.4 33.7L288 439.6l130.7 68.7c23.2 12.2 50.9-7.4 46.4-33.7l-25-145.5 105.7-103c19-18.5 8.5-50.8-17.7-54.6L382 150.2 316.7 17.8c-11.7-23.6-45.6-23.9-57.4 0z" />
              </svg>
            ))}
          </div>
          <h4 className="mt-4 text-xl font-medium text-black md:text-2xl">
            &ldquo;Reliable Services&rdquo;
          </h4>
          <p className="mt-3 text-base leading-relaxed text-[#666]">
            BNT Electrical handled our office lighting upgrade. They recommended
            energy-efficient LED solutions that have already reduced our
            electricity bills significantly.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <Image
              src="/images/Testimonail.png"
              alt="David Thompson"
              width={70}
              height={70}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <h6 className="text-sm font-medium text-black">
                David Thompson
              </h6>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#A0A0A0]">Residential</span>
                <span className="text-[#A0A0A0]">|</span>
                <span className="text-xs text-[#FFB800]">Verified Client</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const services = [
    "Emergency Repair",
    "Residential Electrical",
    "Commercial Electrical",
    "LED Lighting Installation",
    "Electrical Panel Upgrade",
    "Solar Installation",
  ];

  const contactInfo = [
    {
      label: "Call Us Now",
      value: "+27 76 280 2545",
      href: "tel:+27762802545",
      caption: "24/7 Emergency Service Available",
      icon: (
        <path d="M497.39 361.8l-112-48a24 24 0 0 0-28 6.9l-49.6 60.6A370.66 370.66 0 0 1 130.6 204.11l60.6-49.6a23.94 23.94 0 0 0 6.9-28l-48-112A24.16 24.16 0 0 0 122.6.61l-104 24A24 24 0 0 0 0 48c0 256.5 207.9 464 464 464a24 24 0 0 0 23.4-18.6l24-104a24.29 24.29 0 0 0-14.01-27.6z" />
      ),
    },
    {
      label: "Email Us",
      value: "bntelectricalsolutions17@gmail.com",
      href: "mailto:bntelectricalsolutions17@gmail.com",
      caption: "We respond within 4 hours during business hours",
      icon: (
        <path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154.1-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z" />
      ),
    },
    {
      label: "Business Hours",
      value: "Mon to Sun - 7:00 AM - 6:00 PM",
      href: null,
      caption: "Emergency services available 24/7",
      icon: (
        <path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z" />
      ),
    },
    {
      label: "Location",
      value: "Johannesburg, South Africa",
      href: null,
      caption: "Serving the greater Gauteng area",
      icon: (
        <path d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z" />
      ),
    },
  ];

  return (
    <section id="contact" className="bg-white">
      <div className="bg-[#0A0A0A] px-4 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
              Contact Us
            </span>
            <h2 className="mt-3 text-3xl leading-tight text-white md:text-4xl lg:text-5xl">
              Need an Electrician?{" "}
              <span className="text-[#FFB800]">Let&apos;s Get Connected.</span>
            </h2>
            <div className="mx-auto mt-6 h-px w-16 bg-[#FFB800]" />
            <p className="mt-6 text-base leading-relaxed text-[#B0B0B0]">
              Reach out for quotes, emergencies, or any electrical concern. Our
              team is ready to assist you — fast.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] px-4 pb-20 md:px-10 md:pb-28">
        <div className="-mt-16 grid gap-8 lg:grid-cols-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4 bg-white p-6 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center">
                  <svg className="h-6 w-6 text-[#FFB800]" viewBox="0 0 512 512" fill="currentColor">
                    {item.icon}
                  </svg>
                </span>
                <div>
                  <span className="text-xs font-medium uppercase tracking-[2px] text-[#A0A0A0]">
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-0.5 block text-sm font-medium text-black transition-colors hover:text-[#FFB800]"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium text-black">
                      {item.value}
                    </p>
                  )}
                  <p className="mt-0.5 text-xs text-[#A0A0A0]">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <div className="bg-[#F5F5F5] p-8 md:p-10">
              <h3 className="text-xl font-medium text-black">
                Request Your Free Quote
              </h3>
              <div className="mt-2 h-px w-10 bg-[#FFB800]" />
              <form className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-[1px] text-[#A0A0A0]">
                      First Name <span className="text-[#FFB800]">*</span>
                    </label>
                    <input
                      type="text"
                      className="mt-1.5 w-full border border-[#E0E0E0] bg-white px-4 py-2.5 text-sm text-black outline-none transition-colors focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]/20"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-[1px] text-[#A0A0A0]">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="mt-1.5 w-full border border-[#E0E0E0] bg-white px-4 py-2.5 text-sm text-black outline-none transition-colors focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]/20"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-medium uppercase tracking-[1px] text-[#A0A0A0]">
                      Email <span className="text-[#FFB800]">*</span>
                    </label>
                    <input
                      type="email"
                      className="mt-1.5 w-full border border-[#E0E0E0] bg-white px-4 py-2.5 text-sm text-black outline-none transition-colors focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]/20"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium uppercase tracking-[1px] text-[#A0A0A0]">
                      Phone <span className="text-[#FFB800]">*</span>
                    </label>
                    <input
                      type="tel"
                      className="mt-1.5 w-full border border-[#E0E0E0] bg-white px-4 py-2.5 text-sm text-black outline-none transition-colors focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]/20"
                      placeholder="+27 76 280 2545"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-[1px] text-[#A0A0A0]">
                    Service Needed <span className="text-[#FFB800]">*</span>
                  </label>
                  <select className="mt-1.5 w-full border border-[#E0E0E0] bg-white px-4 py-2.5 text-sm text-[#A0A0A0] outline-none transition-colors focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]/20">
                    <option value="">Select an option</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium uppercase tracking-[1px] text-[#A0A0A0]">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    className="mt-1.5 w-full border border-[#E0E0E0] bg-white px-4 py-2.5 text-sm text-black outline-none transition-colors focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]/20"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#FFB800] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#E5A000]"
                >
                  Submit
                </button>
              </form>
              <p className="mt-4 text-xs text-[#A0A0A0]">
                We&apos;ll contact you within 24 hours to schedule your
                consultation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="cta" className="relative bg-[#0A0A0A] px-4 py-20 text-center md:px-10 md:py-24">
      <div className="absolute left-0 right-0 top-0 h-1 bg-[#FFB800]" />
      <div className="relative mx-auto max-w-[700px]">
        <span className="text-sm font-medium uppercase tracking-[3px] text-[#FFB800]">
          Ready to get started?
        </span>
        <div className="mx-auto mt-4 h-px w-8 bg-[#FFB800]" />
        <h2 className="mt-6 text-3xl leading-tight text-white md:text-4xl lg:text-5xl">
          Get Your Free Electrical Quote Today
        </h2>
        <p className="mt-4 text-base leading-relaxed text-[#B0B0B0]">
          Contact us for a free consultation and quote. We&apos;re here to help
          with all your electrical needs.
        </p>
        <Link
          href="https://wa.me/27762802545"
          className="mt-8 inline-flex items-center gap-2 bg-[#FFB800] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#E5A000]"
        >
          <svg className="h-4 w-4" viewBox="0 0 448 512" fill="currentColor">
            <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
          </svg>
          Get My Free Quote
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black border-t border-[#A0A0A0]/30">
      <div className="mx-auto max-w-[1200px] px-4 py-16 md:px-10 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                <rect x="0" y="0" width="36" height="36" rx="4" fill="#FFB800" />
                <path d="M20 4L12 20H18L16 32L28 14H22L24 4H20Z" fill="white" />
              </svg>
              <h2 className="font-heading text-sm font-semibold leading-tight tracking-[2px] text-white">
                ELECTRICAL
                <br />
                SOLUTIONS
              </h2>
            </Link>
            <p className="mt-4 pr-8 text-sm leading-relaxed text-[#B0B0B0]">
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
                  className="flex h-9 w-9 items-center justify-center bg-black text-white transition-colors hover:bg-[#FFB800]"
                  aria-label={social.label}
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 512 512"
                    fill="currentColor"
                  >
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
                    className="text-sm text-[#B0B0B0] transition-colors hover:text-[#FFB800]"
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
                    className="text-sm text-[#B0B0B0] transition-colors hover:text-[#FFB800]"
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
                <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                  <svg
                    className="h-5 w-5 text-[#FFB800]"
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
                  <p className="text-sm text-[#B0B0B0]">+27 76 280 2545</p>
                  <p className="text-sm text-[#B0B0B0]">+27 61 653 1898</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                  <svg
                    className="h-5 w-5 text-[#FFB800]"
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
                  <p className="text-sm text-[#B0B0B0]">
                    bntelectricalsolutions17@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                  <svg
                    className="h-5 w-5 text-[#FFB800]"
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
                  <p className="text-sm text-[#B0B0B0]">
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

      <div className="border-t border-[#A0A0A0]/30">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row md:px-10">
          <p className="text-sm text-[#B0B0B0]">
            &copy; {new Date().getFullYear()} BNT Electrical Solutions. All
            rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-[#B0B0B0]">
            <Link href="#" className="transition-colors hover:text-[#FFB800]">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-[#FFB800]">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
