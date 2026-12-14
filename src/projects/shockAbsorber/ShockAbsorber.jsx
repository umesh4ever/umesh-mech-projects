import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import video from "./shockAbsorber.mp4";
import explodedImage from "./exploded.png";
import assemblyImage from "./shockAbsorber.png";

const objFile = new URL("./objfile.obj", import.meta.url).href;

const projectImages = [
  {
    src: assemblyImage,
    alt: "Assembled coilover shock absorber with orange helical spring around the damper body",
    caption: "Assembled View — Coilover Shock Absorber",
  },
  {
    src: explodedImage,
    alt: "Exploded CAD view of the coilover shock absorber components",
    caption: "Exploded View — Coilover Shock Absorber Components",
  },
];

const components = [
  {
    title: "Helical spring",
    description:
      "The orange coil surrounds the damper assembly and is shown separately in the exploded view.",
  },
  {
    title: "Damper body",
    description:
      "The outer threaded body forms the main housing around the damper and spring assembly.",
  },
  {
    title: "Piston rod",
    description:
      "The central rod and attached shaft are visible extending from the damper body in the exploded view.",
  },
  {
    title: "Spring seats",
    description:
      "The seat and retaining features support the spring at its ends and position it around the damper body.",
  },
  {
    title: "Mounting ends",
    description:
      "The end fittings and eye-shaped mounting interfaces connect the coilover assembly to surrounding structure.",
  },
];

const workflow = [
  "Create parametric sketches for the component geometry.",
  "Model the spring, damper and mounting components in Siemens NX.",
  "Develop the component forms and interfaces.",
  "Apply NX assembly constraints to position the parts.",
  "Integrate the components into the coilover assembly.",
  "Review the assembled and exploded arrangements.",
];

const considerations = [
  {
    title: "Spring and damper integration",
    description:
      "The coil spring is arranged around the damper body as one compact assembly.",
  },
  {
    title: "Component interfaces",
    description:
      "Spring seats, threaded sections and end fittings establish how the modelled parts meet.",
  },
  {
    title: "Assembly constraints",
    description:
      "NX constraints position the individual parts and maintain their intended relationships in the assembly.",
  },
  {
    title: "Mechanical packaging",
    description:
      "The spring, body and mounting ends are arranged along a shared axis within the coilover layout.",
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

function ImageButton({ image, onOpen, className = "" }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Enlarge image: ${image.caption}`}
      className={`group block w-full overflow-hidden border border-slate-300 bg-slate-100 text-left transition hover:border-blue-500 ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.015]"
      />
    </button>
  );
}

export default function ShockAbsorber() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const activeImage =
    activeImageIndex === null ? null : projectImages[activeImageIndex];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (activeImageIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setActiveImageIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveImageIndex((index) =>
          (index - 1 + projectImages.length) % projectImages.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActiveImageIndex((index) => (index + 1) % projectImages.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex]);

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
                Coilover Shock Absorber
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                A Siemens NX component-modelling and assembly project focused
                on a coil spring, damper body and their mechanical interfaces.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {["Siemens NX", "Parametric sketching", "Assembly constraints"].map(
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
                image={projectImages[0]}
                onOpen={() => setActiveImageIndex(0)}
                className="aspect-[1.55] p-3 sm:p-5"
              />
              <figcaption className="mt-3 text-sm text-slate-600">
                {projectImages[0].caption}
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
              title="Modelling and assembling a coilover"
            />
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              This project develops a CAD model of a coilover shock absorber
              in Siemens NX. The objective was to practise parametric sketching
              and component modelling, then build familiarity with NX
              constraints by positioning the individual parts in an assembly.
              The design work focuses on the spring, damper and their
              interfaces without claiming performance analysis or testing.
            </p>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {[
              ["Software", "Siemens NX"],
              ["Project type", "CAD part modelling and assembly"],
              ["Design focus", "Coil spring and damper integration"],
              ["Assembly focus", "NX constraints and component positioning"],
            ].map(([label, value]) => (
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
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="02"
            eyebrow="Complete assembly"
            title="Coil spring and damper in one assembly"
            description="The assembled CAD view shows the spring surrounding the damper body, with mounting interfaces at both ends."
          />
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
            <figure>
              <ImageButton
                image={projectImages[0]}
                onOpen={() => setActiveImageIndex(0)}
                className="aspect-[1.55] p-3 sm:p-5"
              />
              <figcaption className="mt-3 text-sm text-slate-600">
                {projectImages[0].caption}
              </figcaption>
            </figure>
            <div>
              <p className="text-base leading-7 text-slate-600">
                The rendered model brings the helical spring and damper
                together along a common axis. Its end fittings and spring
                seats show how the separate components are packaged in the
                assembled configuration.
              </p>
              <button
                type="button"
                onClick={() => setActiveImageIndex(0)}
                className="mt-6 border-b border-blue-800 pb-1 text-sm font-semibold text-slate-900 transition hover:text-blue-700"
              >
                Enlarge assembled view
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="03"
            eyebrow="Component breakdown"
            title="The parts of the coilover"
            description="Components identified from the assembled and exploded CAD views."
          />
          <div className="grid gap-x-6 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {components.map((component, index) => (
              <article
                key={component.title}
                className="border-t border-slate-300 py-5 sm:px-5 sm:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="text-xs font-semibold tracking-widest text-blue-800">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {component.title}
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
            title="Inspecting the component arrangement"
            description="The exploded view separates the spring, damper parts and mounting features to make their assembly relationships visible."
          />
          <figure>
            <ImageButton
              image={projectImages[1]}
              onOpen={() => setActiveImageIndex(1)}
              className="aspect-[1.65] max-h-[76vh] p-3 sm:p-6"
            />
            <figcaption className="mt-3 text-sm text-slate-600">
              {projectImages[1].caption}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            number="05"
            eyebrow="CAD modelling workflow"
            title="From parametric parts to assembly"
            description="A concise workflow based on the stated NX modelling and assembly goals."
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
            eyebrow="Assembly demonstration"
            title="Coilover assembly video"
            description="Watch the existing video demonstration of the assembled shock absorber."
          />
          <figure>
            <video
              controls
              playsInline
              preload="metadata"
              poster={assemblyImage}
              className="aspect-video w-full border border-slate-300 bg-slate-900"
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <figcaption className="mt-3 text-sm text-slate-600">
              Assembly demonstration — Coilover Shock Absorber.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 border-t border-slate-300 pt-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
              07 / Optional project asset
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">
              3D model download
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Download the coilover OBJ model for offline viewing or further
              inspection.
            </p>
          </div>
          <a
            href={objFile}
            download
            className="inline-flex w-fit items-center border border-blue-800 px-5 py-3 text-sm font-semibold text-blue-800 transition hover:bg-blue-800 hover:text-white"
          >
            Download OBJ
            <span className="ml-3" aria-hidden="true">
              &darr;
            </span>
          </a>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="08"
            eyebrow="Engineering considerations"
            title="Integration, interfaces and packaging"
            description="Assembly considerations shown by the CAD model, not quantified performance results."
          />
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {considerations.map((item, index) => (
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

      <section className="border-t border-slate-300 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl border-l-2 border-blue-800 pl-6 sm:pl-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
            09 / Project conclusion
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            A focused exercise in parametric modelling and assembly design.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
            This Siemens NX project developed experience in parametric
            sketching, individual component modelling, assembly constraints
            and integration of a coil spring with a damper. The assembled,
            exploded and downloadable model present the design work without
            claiming simulation or physical test results.
          </p>
        </div>
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Coilover project image viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveImageIndex(null);
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActiveImageIndex(null)}
            className="absolute right-4 top-4 border border-white/20 px-4 py-2 text-sm font-medium text-white hover:border-blue-400 sm:right-8 sm:top-8"
            aria-label="Close image viewer"
          >
            Close <span aria-hidden="true">&times;</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveImageIndex(
                (index) => (index - 1 + projectImages.length) % projectImages.length,
              )
            }
            className="absolute left-2 top-1/2 -translate-y-1/2 border border-white/20 px-3 py-3 text-white hover:border-blue-400 sm:left-8 sm:px-4"
            aria-label="Previous image"
          >
            &larr;
          </button>
          <figure className="flex max-h-full max-w-6xl flex-col items-center">
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[78vh] max-w-full object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-slate-300">
              {activeImage.caption}
              <span className="ml-3 text-slate-500">
                {activeImageIndex + 1} / {projectImages.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() =>
              setActiveImageIndex((index) => (index + 1) % projectImages.length)
            }
            className="absolute right-2 top-1/2 -translate-y-1/2 border border-white/20 px-3 py-3 text-white hover:border-blue-400 sm:right-8 sm:px-4"
            aria-label="Next image"
          >
            &rarr;
          </button>
        </div>
      )}
    </main>
  );
}