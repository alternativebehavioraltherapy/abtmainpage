import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  Brain,
  HeartPulse,
  GraduationCap,
  Phone,
  ShieldCheck,
  Wind,
  ArrowRight,
  MapPin,
  Mail,
  Globe2,
  BookOpen,
  BadgeCheck,
  CheckCircle2,
  Bot,
  CalendarCheck,
  ExternalLink,
} from "lucide-react";
import { ServiceCard } from "@/components/service-card";
import { CtaBand } from "@/components/cta-band";
import { Button } from "@/components/ui/button";
import { ImageCarousel } from "@/components/image-carousel";
import { homeCarouselSlides } from "@/lib/clinic-images";
import { site } from "@/lib/site";
import { pageHead, pagesSeo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => pageHead(pagesSeo.home),
});

const trustPoints = [
  {
    icon: BadgeCheck,
    title: "Leading clinical expertise",
    detail:
      "Nearly 15 years in neurofeedback. Joshua Moore, MA, LMHC, is Board Certified in Neurofeedback (BCN) through BCIA.",
  },
  {
    icon: Globe2,
    title: "International teaching",
    detail:
      "We train and consult with practitioners worldwide — including phenotype-model courses and publications.",
  },
  {
    icon: BookOpen,
    title: "Phenotype-informed care",
    detail:
      "We use the phenotype model to guide individualized protocols, and share that approach through trainings and writing.",
  },
  {
    icon: ShieldCheck,
    title: "Out-of-network",
    detail:
      "We do not bill insurance directly. Superbills are available for some services, not all, so you may seek reimbursement from your plan.",
  },
  {
    icon: GraduationCap,
    title: "Teaching clinic",
    detail:
      "Supervised technicians in training and interns — sessions $115",
  },
];

const homeCredentials = [
  {
    name: "Board Certified in Neurofeedback",
    detail:
      "Joshua Moore, MA, LMHC, holds BCN certification through the Biofeedback Certification International Alliance — an independent standard for clinicians who practice neurofeedback.",
    href: "https://www.bcia.org",
    img: "/credentials/bcia-bcn-gold.gif",
    alt: "Board Certified in Neurofeedback — Biofeedback Certification International Alliance seal",
  },
  {
    name: "Standards of Care in Neurofeedback",
    detail:
      "Joshua Moore signed the Standards of Care for Neurofeedback working draft, and Alternative Behavioral Therapy is listed in its directory. The seal marks that voluntary practice standard — consent, competence, and honest claims — and is not a license or a certification.",
    href: "https://www.neurofeedbacksoc.com",
    img: "/credentials/neurofeedback-soc-seal.png",
    alt: "Standards of Care in Neurofeedback seal",
  },
  {
    name: "Amen Clinics Brain Health Coach",
    detail:
      "Certified in the Amen Clinics Brain Health Coach program. That training adds a practical brain-health framework — habits, mood, focus, and everyday function — alongside our clinical work.",
    href: "https://www.amenclinics.com/",
    img: "/credentials/amen-brain-health-coach.png",
    alt: "Amen Clinics Brain Health Coach certification badge",
  },
  {
    name: "BEE Medic Training Partner",
    detail:
      "Acknowledged by a major neurofeedback equipment and education provider — supporting our clinical teaching and training work.",
    href: "https://beemedic.com/en/education",
    img: "/credentials/beemedic-partner.png",
    alt: "BEE Medic Authorized Training Partner badge",
  },
];

const heroHighlights = [
  "Neurofeedback & QEEG brain mapping",
  "Talk therapy with EMDR & IFS",
  "Teaching clinic with supervised trainees",
  "Some services may be eligible for reimbursement",
  `Session rates ${site.rates.range} by provider`,
];

function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border bg-bg">
        {/* Partial-height clinic photo + logo watermark — not a full-viewport fill */}
        <div className="relative h-[11.5rem] overflow-hidden sm:h-[13.5rem] md:h-[15.5rem]">
          <img
            src="/clinic/5Q8A0214.jpg"
            alt="Client in a neurofeedback session watching live EEG feedback on a clinic monitor"
            className="absolute inset-0 h-full w-full object-cover object-[center_68%]"
            width={1600}
            height={900}
            decoding="async"
            fetchPriority="high"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-navy/50 via-navy/35 to-bg"
            aria-hidden
          />
          <img
            src="/brand/logo-circle-color.png"
            alt=""
            className="pointer-events-none absolute -right-6 top-1/2 hidden h-40 w-40 -translate-y-1/2 opacity-[0.18] sm:block md:right-10 md:h-48 md:w-48"
            width={192}
            height={192}
            aria-hidden
          />
          <div className="container-abt relative flex h-full items-end pb-3">
            <div className="inline-flex max-w-[min(100%,28rem)] items-center justify-center rounded-2xl border border-border bg-surface/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:max-w-[min(100%,32rem)] sm:px-5 sm:py-3.5 md:max-w-[36rem] md:px-6 md:py-4">
              <img
                src="/brand/logo-horizontal-color.jpg"
                alt={site.name}
                className="mx-auto block h-auto w-full object-contain"
                width={2500}
                height={720}
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="container-abt relative grid items-stretch gap-12 py-10 md:grid-cols-2 md:gap-12 md:py-14 lg:gap-16">
          <div className="flex flex-col">
            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-green/30 bg-green-soft/90 px-4 py-2 text-sm font-semibold uppercase tracking-wider text-navy md:text-base">
              <span
                className="h-2 w-2 rounded-full bg-green"
                aria-hidden
              />
              Vancouver, WA
            </div>

            <h1 className="mt-5 font-display text-4xl leading-[1.1] text-navy text-balance sm:text-5xl md:text-5xl lg:text-[3.5rem]">
              Healing that starts with how your brain works
            </h1>
            <p className="mt-3 text-base font-medium text-navy/80 md:text-lg">
              Neurofeedback · QEEG · Psychotherapy in Vancouver, WA
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button asChild variant="secondary" size="xl" className="shadow-md">
                <a
                  href={site.clientPortal.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden />
                  Client Portal
                </a>
              </Button>
              <Button asChild variant="phone" size="xl" className="shadow-md">
                <a href={site.phoneTel}>
                  <Bot className="h-5 w-5" aria-hidden />
                  Call AI {site.phone}
                </a>
              </Button>
              <Button asChild variant="outline" size="xl">
                <a href={site.staff.tel}>
                  <Phone className="h-5 w-5" aria-hidden />
                  Staff {site.staff.phone}
                </a>
              </Button>
            </div>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted md:text-base">
              Our scheduling system has changed. Use the{" "}
              <a
                href={site.clientPortal.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-green hover:underline"
              >
                Client Portal
              </a>{" "}
              to book and manage visits, or call the AI Scheduling Agent at{" "}
              {site.phone}. Staff line {site.staff.phone} for QEEG, HBOT, or
              other concerns.{" "}
              <Link
                to="/front-desk"
                className="font-semibold text-green hover:underline"
              >
                More information
              </Link>
              .
            </p>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl md:leading-relaxed">
              Neurofeedback, QEEG brain mapping, and talk therapy with EMDR
              & IFS for ADHD, anxiety, PTSD, sleep concerns, and more —
              personalized care focused on lasting change.
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              We help individuals heal, strengthen, and gain personal insight
              through brain-based training and a strong therapeutic
              relationship — care grounded in how your unique nervous system
              works.
            </p>

            <ul className="mt-7 space-y-3">
              {heroHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-base text-navy md:text-lg"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-green md:h-6 md:w-6"
                    aria-hidden
                  />
                  <span className="font-medium leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold">
              <Link
                to="/front-desk"
                className="inline-flex items-center gap-1.5 text-green hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
              >
                How AI scheduling works
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-navy hover:text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
              >
                Explore services
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/about-neurofeedback"
                className="inline-flex items-center gap-1.5 text-navy hover:text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
              >
                About neurofeedback
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-navy hover:text-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green"
              >
                Contact us
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>

          <div className="flex min-w-0">
            <div className="relative mx-auto w-full min-w-0 max-w-lg md:mx-0 md:max-w-none">
              <div
                className="absolute -inset-3 rounded-[2rem] bg-green-soft/60 blur-2xl"
                aria-hidden
              />
              <div className="relative flex h-full min-w-0 flex-col rounded-3xl border border-border bg-surface p-5 shadow-lg sm:p-7 md:p-8">
                <p className="text-lg font-semibold uppercase tracking-wider text-green md:text-xl">
                  Why families choose us
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                  Recognized expertise in neurofeedback — clinical care,
                  teaching, and training partnerships with major equipment
                  providers.
                </p>
                <ul className="mt-6 flex-1 space-y-5">
                  {trustPoints.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.title} className="flex gap-3.5">
                        <Icon
                          className="mt-0.5 h-6 w-6 shrink-0 text-green"
                          aria-hidden
                        />
                        <div className="min-w-0">
                          <p className="text-base font-semibold text-navy md:text-lg">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-sm leading-relaxed text-muted md:text-[0.95rem]">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="border-b border-border bg-surface"
        aria-labelledby="credentials-heading"
      >
        <div className="container-abt py-10 md:py-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-green">
              Credentials
            </p>
            <h2
              id="credentials-heading"
              className="mt-2 font-display text-3xl text-navy text-balance md:text-4xl"
            >
              Certifications behind the care
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
              Independent credentials clients and referring clinicians can
              recognize at a glance.
            </p>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {homeCredentials.map((item) => (
              <li key={item.name} className="min-w-0">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col items-center rounded-2xl border border-border bg-bg p-5 text-center shadow-card transition-all hover:-translate-y-0.5 hover:border-green/40 hover:shadow-md sm:p-6"
                >
                  <div className="flex h-44 w-full items-center justify-center rounded-xl bg-white p-3 sm:h-48">
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="max-h-full max-w-full object-contain"
                      width={320}
                      height={320}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug text-navy group-hover:text-green">
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-green">
                    Learn more
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="who-heading">
        <div className="container-abt grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-wider text-green">
              Who we are
            </p>
            <h2
              id="who-heading"
              className="mt-2 font-display text-3xl text-navy text-balance md:text-4xl"
            >
              Holistic care rooted in the nervous system
            </h2>
          </div>
          <div className="space-y-4 text-muted leading-relaxed lg:col-span-7">
            <p>
              Our focus is to help individuals heal, strengthen, and gain
              personal insight through neurofeedback and counseling. We believe
              in the pursuit of holistic healing — growing from struggles,
              healing from pain, and moving forward to where you want to be.
            </p>
            <p>
              Therapists at Alternative Behavioral Therapy are passionate about
              neurofeedback and equally committed to the therapeutic
              relationship. Care is personalized, evidence-informed, and
              grounded in how your unique brain and nervous system work.
            </p>
            <p>
              With nearly 15 years of neurofeedback experience, Board
              Certification in Neurofeedback (BCN), and an international
              teaching practice, our clinic combines hands-on clinical care with
              the phenotype model used in our trainings and publications.
            </p>
          </div>
        </div>
      </section>

      <section
        className="border-y border-border bg-surface section-pad !py-10 md:!py-12"
        aria-labelledby="clinic-photos-heading"
      >
        <div className="container-abt">
          <div className="mb-6 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-green">
              In the clinic
            </p>
            <h2
              id="clinic-photos-heading"
              className="mt-2 font-display text-2xl text-navy md:text-3xl"
            >
              Real care, real sessions
            </h2>
            <p className="mt-2 text-sm text-muted md:text-base">
              Neurofeedback and QEEG work in a calm, professional setting —
              photos from our Vancouver office.
            </p>
          </div>
          <ImageCarousel slides={homeCarouselSlides} />
        </div>
      </section>

      <section
        className="border-b border-border bg-navy"
        aria-labelledby="teaching-heading"
      >
        <div className="container-abt flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-green-bright">
                <GraduationCap className="h-5 w-5" aria-hidden />
              </div>
              <h2
                id="teaching-heading"
                className="font-display text-xl text-white md:text-2xl"
              >
                A teaching clinic
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
              We regularly train student interns, associate therapists, and
              technicians under clinical supervision. Technicians in training and
              intern sessions are {site.rates.technician}. Availability varies
              — ask about availability on the AI line or staff line.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Button asChild variant="phone" size="lg">
              <a href={site.phoneTel}>Call AI {site.phone}</a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/35 text-white hover:bg-white hover:text-navy"
            >
              <Link to="/the-team">Meet the team</Link>
            </Button>
          </div>
        </div>
      </section>

      <section
        className="section-pad bg-bg"
        aria-labelledby="services-heading"
      >
        <div className="container-abt">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-green">
                Services
              </p>
              <h2
                id="services-heading"
                className="mt-2 font-display text-3xl text-navy md:text-4xl"
              >
                How we help
              </h2>
              <p className="mt-3 text-muted">
                From brain mapping to talk therapy and mentoring — care that
                meets you where you are.
              </p>
            </div>
            <Button asChild variant="soft" size="lg">
              <Link to="/services">
                View all services
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ServiceCard
              title="Neurofeedback"
              description="EEG biofeedback custom-tuned to your nervous system. A natural approach for PTSD, anxiety, depression, ADHD, sleep, and overall wellbeing."
              icon={Brain}
              href="/services"
              hash="neurofeedback"
            />
            <ServiceCard
              title="QEEG Brain Mapping"
              description="About 20 minutes of recording from 19 sites. Careful analysis guides personalized neurofeedback protocols tailored to you."
              icon={Activity}
              href="/services"
              hash="qeeg"
            />
            <ServiceCard
              title="Talk Therapy · EMDR · IFS"
              description="Solution-focused counseling for anxiety, depression, PTSD, dissociation, postpartum, and more. Therapists trained in EMDR and Internal Family Systems."
              icon={HeartPulse}
              href="/services"
              hash="talk-therapy"
            />
            <ServiceCard
              title="HBOT"
              description="General wellness only. Medically screened and medically supervised. Sessions are $95. The medical screening fee is set by the medical provider."
              icon={Wind}
              href="/services"
              hash="hbot"
            />
            <ServiceCard
              title="Mentoring & Courses"
              description="QEEG and neurofeedback mentoring for clinicians worldwide, plus introductory workshops for practitioners expanding their scope."
              icon={GraduationCap}
              href="/services"
              hash="mentoring"
            />
            <article className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-green/40 bg-green-soft/40 p-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-green">
                  Next step
                </p>
                <h3 className="mt-3 font-display text-xl text-navy">
                  Book in the Client Portal
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Our scheduling system has changed. Open the portal to book
                  and manage visits, or call {site.phone}.{" "}
                  <Link
                    to="/front-desk"
                    className="font-semibold text-green hover:underline"
                  >
                    More information
                  </Link>
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <Button asChild variant="secondary" className="w-full">
                  <a
                    href={site.clientPortal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden />
                    Client Portal
                  </a>
                </Button>
                <Button asChild variant="ghost" className="w-full">
                  <a href={site.phoneTel}>
                    <Bot className="h-4 w-4" aria-hidden />
                    Call AI {site.phone}
                  </a>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-pad" aria-labelledby="next-heading">
        <div className="container-abt">
          <h2 id="next-heading" className="sr-only">
            AI scheduling and contact
          </h2>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-border bg-surface p-7 shadow-card md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-green">
                AI scheduling
              </p>
              <h3 className="mt-2 font-display text-2xl text-navy md:text-3xl">
                AI Agent first
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                {site.frontDesk.body}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-ink-soft">
                {[
                  `AI Scheduling Agent ${site.phone} — primary`,
                  "Client Portal for booking and managing visits",
                  `Staff line ${site.staff.phone} — QEEG, HBOT, obstacles`,
                  "First come, first served by availability",
                  "Online booking is a beta option",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="secondary" size="lg">
                  <a
                    href={site.clientPortal.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden />
                    Client Portal
                  </a>
                </Button>
                <Button asChild variant="primary" size="lg">
                  <Link to="/front-desk">AI Info</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={site.phoneTel}>
                    <Bot className="h-4 w-4" aria-hidden />
                    Call AI
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-navy p-7 text-white md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-green-bright">
                Contact
              </p>
              <h3 className="mt-2 font-display text-2xl text-white md:text-3xl">
                Visit or reach the office
              </h3>
              <ul className="mt-6 space-y-4 text-sm text-white/85">
                <li className="flex gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-green-bright"
                    aria-hidden
                  />
                  <span>{site.address.full}</span>
                </li>
                <li>
                  <a
                    href={site.phoneTel}
                    className="flex gap-3 transition-colors hover:text-green-bright"
                  >
                    <Bot
                      className="mt-0.5 h-5 w-5 shrink-0 text-green-bright"
                      aria-hidden
                    />
                    <span>AI Agent: {site.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.staff.tel}
                    className="flex gap-3 transition-colors hover:text-green-bright"
                  >
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-green-bright"
                      aria-hidden
                    />
                    <span>Staff: {site.staff.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.emailMailto}
                    className="flex gap-3 transition-colors hover:text-green-bright"
                  >
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-green-bright"
                      aria-hidden
                    />
                    <span>{site.email}</span>
                  </a>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="phone" size="lg">
                  <Link to="/contact">Contact page</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white/35 text-white hover:bg-white hover:text-navy"
                >
                  <a href={site.phoneTel}>Call AI now</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
