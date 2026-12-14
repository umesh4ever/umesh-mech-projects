import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import cover from "./discBrakeCover.png";
import assemblyVideo from "./discBrake.mp4";

const assemblyImage = {
  src: cover,
  alt: "Exploded CAD view of a floating disc brake assembly showing the rotor, caliper housing and brake pads",
  caption: "Exploded View — Floating Disc Brake Assembly",
};

const projectDetails = [
  ["Software", "Siemens NX"],
  ["Category", "Mechanical Design / CAD Modelling"],
  ["Project type", "Part modelling and assembly design"],
  ["Available still view", "Exploded brake assembly"],
];

const components = [
  {
    number: "01",
    name: "Brake rotor",
    description:
      "The disc is the central rotating component shown in the exploded assembly, with its friction faces and mounting region visible.",
  },
  {
    number: "02",
    name: "Caliper housing",
    description:
      "The red housing components sit around the rotor in the exploded view and form the brake caliper assembly.",
  },
  {
    number: "03",
    name: "Brake pads",
    description:
      "The separate pad pieces are positioned on either side of the rotor in the exploded layout.",
  },
];

const workflow = [
  "Create parametric sketches for the individual parts.",
  "Model the brake components in Siemens NX.",
  "Develop the component geometry to represent the intended parts.",
  "Create a separate assembly file.",
  "Position and integrate the components in the assembly.",
  "Review the completed assembly and its component arrangement.",
];

const designConsiderations = [
  {
    title: "Component geometry",
    description:
      "Model the visible part forms and their mating interfaces while keeping the design focused on the intended brake assembly.",
  },
  {
    title: "Disc and caliper arrangement",
    description:
      "Position the caliper housing and pads relative to the brake rotor as shown in the CAD assembly.",
  },
  {
    title: "Component positioning",
    description:
      "Use the assembly file to organise the individual parts and communicate how they fit together.",
  },
  {
    title: "Assembly compatibility",
    description:
      "Consider the interfaces and relative placement needed for the modelled components to form one mechanical assembly.",
  },
];

function SectionHeading({ number, eyebrow, title, description }) {
  return (
    <div className="mb-9 max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
        {number} / {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

function ImageButton({ onOpen, className = "" }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Enlarge image: ${assemblyImage.caption}`}
      className={`group block w-full overflow-hidden border border-slate-300 bg-slate-100 text-left transition hover:border-blue-500 ${className}`}
    >
      <img
        src={assemblyImage.src}
        alt={assemblyImage.alt}
        className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.015]"
      />
    </button>
  );
}

export default function DiscBrake() {
  const [isImageOpen, setIsImageOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!isImageOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsImageOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isImageOpen]);

  return (
    <main className="min-h-screen bg-slate-200 text-slate-900">
      <section className="border-b border-slate-300 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-800"
          >
            &larr; Back to projects
          </Link>

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
                Mechanical Design / CAD Modelling
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Floating Disc Brake Assembly
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                A Siemens NX component-modelling and assembly project focused
                on building a floating disc brake from individual parts and
                bringing them together in a dedicated assembly file.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {["Siemens NX", "Parametric sketching", "Assembly design"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="border border-slate-400 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>
              <a
                href="#overview"
                className="mt-8 inline-flex border-b border-blue-800 pb-1 text-sm font-semibold text-slate-900 transition hover:text-blue-700"
              >
                Explore the project <span className="ml-2">&darr;</span>
              </a>
            </div>

            <figure>
              <ImageButton
                onOpen={() => setIsImageOpen(true)}
                className="aspect-[1.35] p-3 sm:p-5"
              />
              <figcaption className="mt-3 text-sm text-slate-600">
                {assemblyImage.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-8 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              number="01"
              eyebrow="Project overview"
              title="Modelling a brake assembly from its individual parts"
            />
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              This project develops a CAD model of a floating disc brake
              assembly using Siemens NX. The objective was to practise
              parametric sketching and component assembly while keeping the
              modelled parts close to real brake components. Individual parts
              were designed and brought together in a separate assembly file,
              with the work centred on component geometry and integration.
            </p>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {projectDetails.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[minmax(8rem,0.7fr)_1fr] gap-4 py-4"
              >
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="text-sm font-medium text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <SectionHeading
              number="02"
              eyebrow="Assembly showcase"
              title="A view into the component arrangement"
              description="The supplied still render shows the brake components separated to make their relative positions and assembly relationships visible."
            />
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              The project folder contains one CAD screenshot: the exploded
              assembly view shown above and in detail below. No separate
              assembled-perspective or individual-part screenshots are
              available.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsImageOpen(true)}
            className="w-fit border-b border-blue-800 pb-1 text-sm font-semibold text-slate-900 transition hover:text-blue-700"
          >
            Open the supplied CAD view
          </button>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="03"
            eyebrow="Component breakdown"
            title="Identifiable brake components"
            description="The available exploded render clearly shows these main elements. Separate component renders were not supplied."
          />
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {components.map((component) => (
              <article
                key={component.number}
                className="border-t border-slate-300 py-5 sm:px-5 sm:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="text-xs font-semibold tracking-widest text-blue-800">
                  {component.number}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {component.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {component.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="04"
            eyebrow="Exploded assembly"
            title="Part relationships, made visible"
            description="The exploded layout separates the rotor, caliper housing and pads to show their relative positions before assembly."
          />
          <figure>
            <ImageButton
              onOpen={() => setIsImageOpen(true)}
              className="aspect-[1.48] max-h-[76vh] p-3 sm:p-6"
            />
            <figcaption className="mt-3 text-sm text-slate-600">
              {assemblyImage.caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            number="05"
            eyebrow="CAD modelling workflow"
            title="From sketches to assembly review"
            description="A modelling sequence based on the stated project scope."
          />
          <ol className="divide-y divide-slate-300 border-y border-slate-300">
            {workflow.map((step, index) => (
              <li key={step} className="flex items-center gap-5 py-4">
                <span className="font-mono text-sm text-blue-800">
                  0{index + 1}
                </span>
                <span className="text-sm font-medium text-slate-800 sm:text-base">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="06"
            eyebrow="Assembly video"
            title="The brake assembly in motion"
            description="Watch the supplied project video to see the assembled brake mechanism."
          />
          <figure>
            <video
              controls
              playsInline
              preload="metadata"
              poster={cover}
              className="aspect-video w-full border border-slate-300 bg-slate-900"
            >
              <source src={assemblyVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <figcaption className="mt-3 text-sm text-slate-600">
              Assembly demonstration — Floating Disc Brake.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="07"
            eyebrow="Engineering considerations"
            title="Designing for component integration"
            description="These are modelling and assembly considerations, not validated performance results."
          />
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {designConsiderations.map((item, index) => (
              <article
                key={item.title}
                className="border-t border-slate-300 py-5 sm:px-5 sm:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="text-xs font-semibold tracking-widest text-blue-800">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl border-l-2 border-blue-800 pl-6 sm:pl-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
            08 / Project conclusion
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            A practical Siemens NX study in part modelling and assembly design.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
            The project provided experience with parametric sketching,
            developing individual brake components and integrating them in a
            mechanical assembly. It demonstrates CAD modelling and Siemens NX
            assembly design without claiming analysis or physical testing.
          </p>
        </div>
      </section>

      {isImageOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Floating disc brake assembly image viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsImageOpen(false);
          }}
        >
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            className="absolute right-4 top-4 border border-white/20 px-4 py-2 text-sm font-medium text-white hover:border-blue-400 sm:right-8 sm:top-8"
            aria-label="Close image viewer"
          >
            Close <span aria-hidden="true">&times;</span>
          </button>
          <figure className="flex max-h-full max-w-6xl flex-col items-center">
            <img
              src={assemblyImage.src}
              alt={assemblyImage.alt}
              className="max-h-[82vh] max-w-full object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-slate-300">
              {assemblyImage.caption}
            </figcaption>
          </figure>
        </div>
      )}
    </main>
  );
}
