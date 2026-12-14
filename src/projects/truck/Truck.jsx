import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import truckCover from "./truckCover.png";
import dragForce from "./dragForce.png";
import liftForce from "./liftForce.png";
import pressureContour from "./pressureContour.png";
import streamline from "./streamline.png";
import velocityContour from "./velocityContour.png";

const results = [
  {
    src: dragForce,
    alt: "ANSYS force calculator result for force on the truck wall in the global X direction",
    caption: "Drag Force — Global X Wall Force",
    interpretation:
      "The calculator screenshot reports the force on the selected wall in the global X direction. The image preserves the reported value and units; sign and reference conventions are not inferred here.",
  },
  {
    src: liftForce,
    alt: "ANSYS force calculator result for force on the truck wall in the global Y direction",
    caption: "Lift Force — Global Y Wall Force",
    interpretation:
      "The second force-calculator screenshot reports the wall force in the global Y direction. It is presented as shown, without assigning an unsupported upward or downward sign convention.",
  },
  {
    src: pressureContour,
    alt: "Pressure contour on the truck and surrounding flow domain",
    caption: "Pressure Contour",
    interpretation:
      "The contour shows higher pressure on the forward-facing surfaces and lower-pressure regions around parts of the upper body and vehicle edges, indicating a non-uniform pressure field around the truck.",
  },
  {
    src: velocityContour,
    alt: "Velocity contour showing flow variation around the truck body",
    caption: "Velocity Contour",
    interpretation:
      "The velocity field varies around the cab and body. Lower-speed regions are visible downstream of the cab, while the surrounding contours show how the flow is redirected around the geometry.",
  },
  {
    src: streamline,
    alt: "Velocity streamlines curving over and around the truck with a wake behind the cab",
    caption: "Velocity Streamlines",
    interpretation:
      "The streamlines bend over the cab and around the truck. Curved and looping paths downstream of the cab indicate a wake region in the displayed flow visualization.",
  },
];

const methodology = [
  {
    title: "Geometry preparation",
    description:
      "The project description identifies a simplified truck body created in ANSYS SpaceClaim for the external-flow study.",
  },
  {
    title: "Computational domain and mesh",
    description:
      "A surrounding flow domain and mesh are required for the CFX analysis. No mesh view, domain dimensions or mesh details are included in the available project assets.",
  },
  {
    title: "Boundary conditions",
    description:
      "Boundary conditions define the flow and wall behaviour for the model. Their types and values are not documented in the supplied materials.",
  },
  {
    title: "Solver setup",
    description:
      "ANSYS CFX was used for the solution. Solver settings, convergence criteria and turbulence model are not specified here.",
  },
  {
    title: "Post-processing",
    description:
      "The available outputs include pressure and velocity contours, velocity streamlines and force-calculator screenshots for global X and Y directions.",
  },
];

const engineeringNotes = [
  {
    title: "Front-face pressure",
    description:
      "Elevated pressure on the forward-facing surfaces and lower-pressure areas elsewhere contribute to the pressure distribution around the body.",
  },
  {
    title: "Flow around the cab",
    description:
      "The velocity contours and streamlines show flow being redirected over the cab and around the truck geometry.",
  },
  {
    title: "Downstream wake",
    description:
      "The streamline visualization shows curved paths behind the cab, while the velocity plot displays a lower-speed downstream region.",
  },
  {
    title: "Force interpretation",
    description:
      "The X- and Y-direction force screenshots provide directional wall-force outputs. Their reference/sign conventions are not expanded beyond what the images show.",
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

function ImageButton({ image, onOpen, className = "", loading = "lazy" }) {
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
        loading={loading}
        className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.015]"
      />
    </button>
  );
}

export default function Truck() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const activeImage =
    activeImageIndex === null ? null : results[activeImageIndex];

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
          (index - 1 + results.length) % results.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActiveImageIndex((index) => (index + 1) % results.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex]);

  const openImage = (image) => {
    const index = results.findIndex((result) => result.src === image.src);
    setActiveImageIndex(index >= 0 ? index : 0);
  };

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
                Computational Fluid Dynamics / ANSYS CFX
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                CFD Analysis of Truck Aerodynamics
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                A CFD study of airflow around a simplified truck body, using
                SpaceClaim for geometry preparation and ANSYS CFX to examine
                pressure, velocity, streamlines and directional wall forces.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {["ANSYS SpaceClaim", "ANSYS CFX", "External flow"].map(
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
                Explore the analysis <span className="ml-2">&darr;</span>
              </a>
            </div>
            <figure>
              <ImageButton
                image={{
                  src: truckCover,
                  alt: "ANSYS velocity streamlines passing over and around the truck body",
                  caption: "Flow visualization — Truck aerodynamics",
                }}
                onOpen={() => openImage(results[4])}
                className="aspect-[1.45] p-2 sm:p-4"
                loading="eager"
              />
              <figcaption className="mt-3 text-sm text-slate-600">
                Flow visualization — Truck aerodynamics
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
              title="Examining flow around a truck body"
            />
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              The objective was to perform a CFX analysis of a simplified
              truck body and examine aerodynamic lift and drag forces. The
              geometry was created in ANSYS SpaceClaim; ANSYS CFX was used for
              the solution and pre- and post-processing. The available results
              present force-calculator outputs alongside pressure and flow
              visualizations.
            </p>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {[
              ["Geometry", "Simplified truck body"],
              ["Preparation", "ANSYS SpaceClaim"],
              ["CFD solver", "ANSYS CFX"],
              ["Outputs", "Forces, contours and streamlines"],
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
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            number="02"
            eyebrow="Geometry and computational domain"
            title="A simplified body in a surrounding flow region"
          />
          <div className="space-y-5 text-base leading-7 text-slate-600">
            <p>
              The project description identifies the truck body as a
              simplified geometry built in SpaceClaim. The contour and
              streamline images show that body within a surrounding flow
              region.
            </p>
            <p>
              No standalone geometry, mesh or domain-setup image is included
              with the project assets. Domain dimensions and mesh details are
              therefore not specified on this page.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="03"
            eyebrow="CFD methodology"
            title="From prepared geometry to flow results"
            description="The steps below describe the analysis workflow at a high level. Unavailable setup details are left unspecified."
          />
          <ol className="grid gap-0 sm:grid-cols-2 lg:grid-cols-5">
            {methodology.map((step, index) => (
              <li
                key={step.title}
                className="border-t border-slate-300 py-5 sm:px-4 sm:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="text-xs font-semibold tracking-widest text-blue-800">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-l-2 border-slate-400 pl-4 text-sm leading-6 text-slate-600">
            The project assets do not document mesh settings, boundary-condition
            values, solver controls, turbulence model or validation data.
          </p>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="04"
            eyebrow="CFD results"
            title="Five views of the truck flow field"
            description="Open any result to inspect the full-size image. Captions describe the displayed output without extending beyond the supplied evidence."
          />
          <div className="grid gap-8 md:grid-cols-2 md:gap-6">
            {results.map((result, index) => (
              <figure
                key={result.caption}
                className={index === results.length - 1 ? "md:col-span-2" : ""}
              >
                <ImageButton
                  image={result}
                  onOpen={() => openImage(result)}
                  className={index === results.length - 1
                    ? "aspect-[1.55] p-2 sm:p-4"
                    : "aspect-[1.4] p-2 sm:p-4"}
                />
                <figcaption className="mt-4">
                  <h3 className="text-base font-semibold text-slate-900">
                    {result.caption}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {result.interpretation}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="05"
            eyebrow="Engineering interpretation"
            title="What the visualizations indicate"
            description="Observations are limited to the visible contours, streamlines and force-calculator screenshots."
          />
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringNotes.map((note, index) => (
              <article
                key={note.title}
                className="border-t border-slate-300 py-5 sm:px-5 sm:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="text-xs font-semibold tracking-widest text-blue-800">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {note.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {note.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl border-l-2 border-blue-800 pl-6 sm:pl-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
            06 / Project conclusion
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            A visual CFD study of truck-body aerodynamics.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
            The project combines SpaceClaim geometry preparation with ANSYS
            CFX post-processing to examine forces, pressure, velocity and
            streamlines around a simplified truck. It demonstrates an
            end-to-end CFD workflow without claiming undocumented solver
            settings, validation or performance conclusions.
          </p>
        </div>
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Truck CFD result image viewer"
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
                (index) => (index - 1 + results.length) % results.length,
              )
            }
            className="absolute left-2 top-1/2 -translate-y-1/2 border border-white/20 px-3 py-3 text-white hover:border-blue-400 sm:left-8 sm:px-4"
            aria-label="Previous result"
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
                {activeImageIndex + 1} / {results.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() =>
              setActiveImageIndex((index) => (index + 1) % results.length)
            }
            className="absolute right-2 top-1/2 -translate-y-1/2 border border-white/20 px-3 py-3 text-white hover:border-blue-400 sm:right-8 sm:px-4"
            aria-label="Next result"
          >
            &rarr;
          </button>
        </div>
      )}
    </main>
  );
}
