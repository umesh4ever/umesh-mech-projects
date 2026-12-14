import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import cover from "./cover.png";
import heatFluxVariation1 from "./heatFluxVariation1.png";
import heatFluxVariation2 from "./heatFluxVariation2.png";
import areaDiagram from "./areaDiagram.png";
import convectionDiagram from "./convectionDiagram.png";
import meshDiagram from "./meshDiagram.png";
import materialDiagram from "./materialDiagram.png";
import snCurve from "./snCurve.png";
import boundaryConditions from "./boundaryConditions.png";
import temperatureResult from "./temperatureResult.png";
import totalHeatFluxResult from "./totalHeatFluxResult.png";

const reportPdf = new URL("./discBrake_CAE.pdf", import.meta.url).href;

const images = [
  {
    src: meshDiagram,
    alt: "Finite-element mesh of the disc brake rotor",
    caption: "Rotor finite-element mesh used in the analysis",
    frame: "aspect-[1.28] p-3 sm:p-4",
  },
  {
    src: cover,
    alt: "Handwritten sketch of the front and rear braking-energy split",
    caption: "Handwritten front/rear braking-energy split",
    frame: "aspect-[1.8]",
    rotateClockwise: true,
  },
  {
    src: heatFluxVariation1,
    alt: "Handwritten rotor geometry with outer and inner radii marked",
    caption: "Rotor geometry sketch",
    frame: "aspect-[1.3] p-3",
  },
  {
    src: heatFluxVariation2,
    alt: "Handwritten brake-pad geometry sketch",
    caption: "Brake-pad geometry sketch",
    frame: "aspect-[1.3] p-3",
  },
  {
    src: areaDiagram,
    alt: "Handwritten diagram of the rotor braking area on both faces",
    caption: "Heat-transfer area on both rotor faces",
    frame: "aspect-[2.8] p-3",
  },
  {
    src: materialDiagram,
    alt: "ANSYS gray cast iron material properties table",
    caption: "Gray cast iron material properties in ANSYS",
    frame: "aspect-[2.8] p-2",
  },
  {
    src: convectionDiagram,
    alt: "ANSYS table of convection coefficient and ambient temperature",
    caption: "Convection coefficient and ambient temperature",
    frame: "aspect-[3] p-3",
  },
  {
    src: temperatureResult,
    alt: "Earlier transient thermal temperature contour of the meshed rotor at 4 seconds",
    caption: "Earlier temperature contour at 4 s — not the final reported peak",
    frame: "aspect-[1.85] p-2",
  },
  {
    src: totalHeatFluxResult,
    alt: "Earlier total heat-flux contour of the meshed rotor at 4 seconds",
    caption: "Earlier total heat-flux result at 4 s — not the applied input",
    frame: "aspect-[1.85] p-2",
  },
  {
    src: snCurve,
    alt: "ANSYS S-N material input table showing log-log interpolation and material properties",
    caption: "ANSYS S-N material input table",
    frame: "aspect-[2.8] p-2",
  },
  {
    src: boundaryConditions,
    alt: "Material S-N curve graph plotting alternating stress against cycles",
    caption: "Material S-N curve used for the fatigue assessment",
    frame: "aspect-[1.67] p-3",
  },
];

const scenario = [
  ["Vehicle mass", "1,500 kg"],
  ["Speed", "100 → 0 km/h"],
  ["Braking time", "4 s"],
  ["Front / rear bias", "70% / 30%"],
];

const calculations = [
  {
    label: "Total kinetic energy",
    value: "≈578 kJ",
    detail: "½mv² for the stated mass and initial speed.",
  },
  {
    label: "Energy to one front rotor",
    value: "≈202.6 kJ",
    detail: "70% front share divided between the two front rotors.",
  },
  {
    label: "Calculated average heat flux",
    value: "≈0.525 W/mm²",
    detail: "Average rotor power divided by the two-face area.",
  },
];

const geometry = [
  ["Outer diameter", "300 mm"],
  ["Outer radius", "150 mm"],
  ["Inner radius", "84.5 mm"],
  ["Area, both faces", "≈96,508 mm²"],
];

const structuralResults = [
  ["Maximum von Mises stress", "108.3 MPa"],
  ["Factor of safety", "2.65"],
  ["Maximum thermal deformation", "0.156 mm"],
  ["Fatigue assessment", ">10⁷ cycles"],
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

function ImageContent({ image }) {
  const rotationStyle = image.rotateClockwise
    ? {
        position: "absolute",
        left: "22.22%",
        top: "-40%",
        width: "55.56%",
        height: "180%",
        transform: "rotate(90deg)",
      }
    : undefined;

  return (
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      style={rotationStyle}
      className={`${
        image.rotateClockwise ? "absolute max-w-none" : "h-full w-full"
      } object-contain`}
    />
  );
}

function ImageCard({ image, index, onOpen, className = "" }) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Enlarge image: ${image.caption}`}
        className={`relative block w-full overflow-hidden border border-slate-300 bg-slate-100 text-left transition hover:border-blue-500 ${image.frame}`}
      >
        <ImageContent image={image} />
      </button>
      <figcaption className="mt-3 text-sm text-slate-600">
        {image.caption}
      </figcaption>
    </figure>
  );
}

export default function DiscBrakeCae() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (activeImageIndex === null) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") setActiveImageIndex(null);
      if (event.key === "ArrowRight") {
        setActiveImageIndex((current) => (current + 1) % images.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveImageIndex(
          (current) => (current - 1 + images.length) % images.length,
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex]);

  const activeImage =
    activeImageIndex === null ? null : images[activeImageIndex];

  return (
    <main className="min-h-screen bg-slate-200 text-slate-900">
      <section className="border-b border-slate-300 px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-800"
          >
            &larr; Back to projects
          </Link>

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
                01 / Project overview
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Disc Brake Rotor CAE Analysis
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                A transient thermal and structural assessment of a gray cast
                iron rotor during a 4-second braking event, carried out in
                ANSYS.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-600">
                The objective is to calculate braking heat input, review the
                rotor temperature response, and assess the reported structural
                and fatigue results.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["ANSYS", "Transient thermal", "Rotor assessment"].map(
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
            </div>
            <ImageCard
              image={images[0]}
              index={0}
              onOpen={setActiveImageIndex}
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="02"
            eyebrow="Braking scenario & energy calculations"
            title="From vehicle energy to rotor heat input"
            description="The 70% front share is divided between the two front rotors for the single-rotor calculation."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <ImageCard
              image={images[1]}
              index={1}
              onOpen={setActiveImageIndex}
            />
            <div>
              <dl className="grid grid-cols-2 gap-x-6 divide-y divide-slate-300 border-y border-slate-300 sm:gap-x-10">
                {scenario.map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-3 py-3"
                  >
                    <dt className="text-sm text-slate-500">{label}</dt>
                    <dd className="text-sm font-semibold text-slate-800">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {calculations.map((item) => (
                  <article
                    key={item.label}
                    className="border border-slate-300 bg-slate-100 p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">
                      {item.label}
                    </p>
                    <p className="mt-2 text-xl font-semibold text-slate-900">
                      {item.value}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-slate-600">
                      {item.detail}
                    </p>
                  </article>
                ))}
              </div>
              <p className="mt-4 border-l-2 border-blue-800 pl-4 text-sm leading-6 text-slate-600">
                The area and average-flux calculation are based on the confirmed
                rotor radii. The average calculated heat flux is distinct from
                the peak time-dependent applied input shown in the next section.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="03"
            eyebrow="Rotor geometry, material & meshing"
            title="Model definition and analysis inputs"
            description="The project geometry uses the confirmed 300 mm outer diameter and the radii shown in the rotor sketch. The hero image shows the available rotor mesh."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
              <ImageCard
                image={images[2]}
                index={2}
                onOpen={setActiveImageIndex}
              />
              <ImageCard
                image={images[3]}
                index={3}
                onOpen={setActiveImageIndex}
              />
              <ImageCard
                image={images[4]}
                index={4}
                onOpen={setActiveImageIndex}
                className="sm:col-span-2"
              />
            </div>
            <div>
              <dl className="grid grid-cols-2 divide-y divide-slate-300 border-y border-slate-300">
                {geometry.map(([label, value]) => (
                  <div key={label} className="py-3 pr-3">
                    <dt className="text-sm text-slate-500">{label}</dt>
                    <dd className="mt-1 font-semibold text-slate-800">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Both-face area = 2π(150² − 84.5²).
              </p>

              <div className="mt-7">
                <p className="mb-3 text-sm font-semibold text-slate-800">
                  Gray cast iron
                </p>
                <ImageCard
                  image={images[5]}
                  index={5}
                  onOpen={setActiveImageIndex}
                />
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  The project material data lists density 7,200 kg/m³, Young’s
                  modulus 110 GPa and Poisson’s ratio 0.28. The supplied thermal
                  expansion value is 1.2 × 10⁻⁵ °C⁻¹; the visible ANSYS table
                  shows 1.0 × 10⁻⁵ °C⁻¹.
                </p>
              </div>
              <p className="mt-5 border-l-2 border-slate-400 pl-4 text-sm leading-6 text-slate-600">
                Mesh element size and count are not documented in the supplied
                project screenshots.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="04"
            eyebrow="Thermal setup & boundary conditions"
            title="Transient heat input and convection"
          />
          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <dl className="divide-y divide-slate-300 border-y border-slate-300">
              <div className="py-4">
                <dt className="text-sm font-semibold text-slate-800">
                  Applied heat flux
                </dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  Time-varying input over 4 s, applied to both rotor faces;
                  peak approximately 0.54 W/mm².
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-sm font-semibold text-slate-800">
                  Convection
                </dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  Applied to both faces. The coefficient decreases linearly
                  from 80 to 10 W/m²·°C as vehicle speed reduces.
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-sm font-semibold text-slate-800">
                  Ambient temperature
                </dt>
                <dd className="mt-1 text-sm leading-6 text-slate-600">
                  Constant at 25 °C throughout the braking event.
                </dd>
              </div>
            </dl>
            <div>
              <ImageCard
                image={images[6]}
                index={6}
                onOpen={setActiveImageIndex}
              />
              <p className="mt-4 border-l-2 border-blue-800 pl-4 text-sm leading-6 text-slate-600">
                The calculated average of ≈0.525 W/mm² is separate from the
                applied profile’s ≈0.54 W/mm² peak. The available information
                does not establish that the profile’s time integral exactly
                matches the calculated braking energy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="05"
            eyebrow="Thermal results"
            title="Final reported temperature and supporting contours"
            description="The final project-reported peak temperature is 127.3 °C. The available result screenshots are from an older analysis set and are shown only as supporting visuals."
          />
          <p className="mb-6 border-l-2 border-blue-800 pl-4 text-lg font-semibold text-slate-900">
            Final reported peak temperature: 127.3 °C
          </p>
          <div className="grid gap-x-6 gap-y-8 md:grid-cols-2">
            <ImageCard
              image={images[7]}
              index={7}
              onOpen={setActiveImageIndex}
            />
            <ImageCard
              image={images[8]}
              index={8}
              onOpen={setActiveImageIndex}
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="06"
            eyebrow="Structural & fatigue results"
            title="Reported mechanical response"
            description="Final project-reported values are shown directly; no stress, deformation or fatigue-life contour is available in the supplied image set."
          />
          <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {structuralResults.map(([label, value]) => (
              <article
                key={label}
                className="border-y border-slate-300 py-4"
              >
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">
                  {value}
                </p>
                {label === "Fatigue assessment" && (
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Infinite life beyond this cycle count within the assessed
                    conditions.
                  </p>
                )}
              </article>
            ))}
          </div>
          <div className="mt-8 grid items-start gap-x-8 gap-y-6 md:grid-cols-2">
            <ImageCard
              image={images[9]}
              index={9}
              onOpen={setActiveImageIndex}
            />
            <ImageCard
              image={images[10]}
              index={10}
              onOpen={setActiveImageIndex}
            />
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-600">
            The S-N curve is the fatigue material input. Other supplied tables
            show temperature and total heat-flux histories, not structural
            contours, so they are not presented as stress or deformation plots.
          </p>
        </div>
      </section>

      <section className="border-t border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="07"
            eyebrow="Conclusion & project report"
            title="Thermal and structural assessment of the rotor"
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
            <p className="max-w-3xl text-base leading-8 text-slate-600">
              The project connects a vehicle braking scenario to transient
              rotor heating, convection, and reported structural and fatigue
              outcomes in ANSYS. It demonstrates a focused thermo-mechanical
              CAE workflow without claiming experimental validation.
            </p>
            <div className="border-y border-slate-300">
              <a
                href={reportPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-slate-300 py-4 text-sm font-semibold text-slate-900 transition hover:text-blue-800"
              >
                View Report <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged project image"
          onClick={() => setActiveImageIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveImageIndex(null)}
            aria-label="Close enlarged image"
            className="absolute right-4 top-4 border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:border-white"
          >
            Close
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImageIndex(
                (activeImageIndex - 1 + images.length) % images.length,
              );
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 px-3 py-2 text-3xl text-white transition hover:text-blue-200 sm:left-6"
          >
            ‹
          </button>
          <figure
            className="flex max-h-full w-full max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            {activeImage.rotateClockwise ? (
              <div className="relative aspect-[1.8] w-full max-w-5xl">
                <ImageContent image={activeImage} />
              </div>
            ) : (
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[78vh] max-w-full object-contain"
              />
            )}
            <figcaption className="mt-4 text-center text-sm text-white sm:text-base">
              {activeImage.caption}
              <span className="ml-2 text-white/60">
                ({activeImageIndex + 1} / {images.length})
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImageIndex((activeImageIndex + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-2 text-3xl text-white transition hover:text-blue-200 sm:right-6"
          >
            ›
          </button>
        </div>
      )}
    </main>
  );
}
