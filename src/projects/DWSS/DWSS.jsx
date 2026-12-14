import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import assemblyInside from "./assembly_inside.png";
import assemblyIso from "./assembly_iso.png";
import assemblyOutside from "./assembly_outside.png";
import brakeAssembly from "./complete assembly.png";
import discRotor from "./disc_rotor.png";
import steeringKnuckle from "./knuckle_iso_image.png";
import shockSection from "./suspension_assembly_section_view.png";

const assemblyViews = [
  {
    src: assemblyIso,
    alt: "Isometric CAD view of the complete double wishbone suspension assembly",
    caption: "Isometric View — Complete Double Wishbone Assembly",
  },
  {
    src: assemblyInside,
    alt: "Inside-facing CAD view showing suspension links and wheel-end components",
    caption: "Inside View — Suspension and Wheel-End Integration",
  },
  {
    src: assemblyOutside,
    alt: "Outside-facing CAD view of the suspension and wheel assembly",
    caption: "Outside View — Suspension Assembly",
  },
];

const componentGroups = [
  {
    title: "Upper and Lower Control Arms",
    image: assemblyInside,
    alt: "Upper and lower wishbones connected to the wheel-end assembly",
    description:
      "Unequal-length control arms locate the wheel assembly and define the double wishbone suspension architecture.",
  },
  {
    title: "Steering Knuckle / Upright",
    image: steeringKnuckle,
    alt: "Isometric CAD model of the steering knuckle with hub housing and mounting ears",
    description:
      "The upright brings together the hub housing and the mounting interfaces for the suspension links and wheel end.",
  },
  {
    title: "Coil-Over Shock Absorber",
    image: shockSection,
    alt: "Sectional CAD view of a coil-over spring and damper",
    description:
      "A sectional model shows the helical spring around the damper body, with the internal piston and rod arrangement visible.",
  },
  {
    title: "Brake Rotor",
    image: discRotor,
    alt: "CAD model of a cross-drilled ventilated brake rotor",
    description:
      "The rotor model combines a cross-drilled friction surface, ventilated construction and central mounting section.",
  },
  {
    title: "Brake Caliper Assembly",
    image: brakeAssembly,
    alt: "Exploded CAD view of the rotor, caliper housing and brake pads",
    description:
      "The exploded view presents the caliper housing, brake pads and rotor as a brake-system subassembly.",
  },
  {
    title: "Wheel and Hub Assembly",
    image: assemblyOutside,
    alt: "Outside view of the wheel and hub integrated with suspension components",
    description:
      "The assembly views show the wheel-end packaging around the hub, rotor, caliper and suspension links.",
  },
];

const engineeringDetails = [
  {
    eyebrow: "01 / UPRIGHT",
    title: "Steering knuckle",
    image: steeringKnuckle,
    alt: "Steering knuckle CAD model showing hub housing and suspension interfaces",
    caption: "CAD Model — Steering Knuckle / Upright",
    description:
      "The knuckle brings the wheel-end interfaces together in one component. Its central cylindrical housing is surrounded by mounting features that connect the upright to the upper and lower suspension links and the rest of the wheel-end assembly.",
  },
  {
    eyebrow: "02 / BRAKING",
    title: "Rotor and caliper",
    image: discRotor,
    secondaryImage: brakeAssembly,
    alt: "CAD model of the cross-drilled ventilated brake rotor",
    secondaryAlt: "Exploded CAD view of brake rotor, caliper housing and pads",
    caption: "CAD Model — Cross-Drilled Ventilated Brake Rotor",
    secondaryCaption: "Exploded View — Disc Brake Assembly",
    description:
      "The rotor model shows the drilled friction faces, internal ventilation features and central mounting section. The exploded view complements it with the caliper housing and pad arrangement, making the component interfaces easier to inspect.",
  },
  {
    eyebrow: "03 / DAMPING",
    title: "Coil-over shock absorber",
    image: shockSection,
    alt: "Sectional CAD view of the coil-over shock absorber and internal damper",
    caption: "Sectional View — Coil-Over Shock Absorber",
    description:
      "The sectional view exposes the helical coil spring, threaded outer body and damper internals, including the piston and rod arrangement. It communicates how the spring and damper are packaged as one assembly.",
  },
];

const galleryImages = [
  ...assemblyViews,
  {
    src: steeringKnuckle,
    alt: "Isometric CAD model of the steering knuckle",
    caption: "CAD Model — Steering Knuckle / Upright",
  },
  {
    src: discRotor,
    alt: "CAD model showing the rotor face and ventilated edge",
    caption: "CAD Model — Cross-Drilled Ventilated Brake Rotor",
  },
  {
    src: brakeAssembly,
    alt: "Exploded brake assembly with rotor, caliper components and pads",
    caption: "Exploded View — Disc Brake Assembly",
  },
  {
    src: shockSection,
    alt: "Sectional view revealing the coil-over spring and damper internals",
    caption: "Sectional View — Coil-Over Shock Absorber",
  },
];

const engineeringConsiderations = [
  {
    title: "Suspension architecture",
    description:
      "Unequal-length upper and lower wishbones form the suspension layout and provide the wheel-positioning links.",
  },
  {
    title: "Suspension kinematics",
    description:
      "Control-arm geometry influences how wheel camber changes as the suspension moves. This project presents the CAD architecture; no kinematic simulation is claimed.",
  },
  {
    title: "Wheel-end packaging",
    description:
      "The wheel, hub, rotor and caliper are arranged alongside the suspension links within the available corner assembly space.",
  },
  {
    title: "Mechanical integration",
    description:
      "Assembly work focuses on component positioning, mounting interfaces and alignment across the suspension and brake subassemblies.",
  },
];

const workflow = [
  "Individual component modelling",
  "Suspension component development",
  "Brake and shock absorber subassembly modelling",
  "Assembly positioning and constraints",
  "Complete assembly integration",
  "Geometric inspection",
];

const technicalDetails = [
  ["Software", "Siemens NX"],
  ["System", "Unequal-length double wishbone"],
  ["Category", "Automotive engineering"],
  ["Project type", "CAD modelling and assembly design"],
  ["Main focus", "Suspension and braking-system integration"],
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

export default function DWSS() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const activeImage =
    activeImageIndex === null ? null : galleryImages[activeImageIndex];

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
          (index - 1 + galleryImages.length) % galleryImages.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActiveImageIndex((index) => (index + 1) % galleryImages.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex]);

  const openImage = (image) => {
    const index = galleryImages.findIndex((galleryImage) => galleryImage.src === image.src);
    setActiveImageIndex(index >= 0 ? index : 0);
  };

  const showPreviousImage = () => {
    setActiveImageIndex((index) =>
      (index - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  const showNextImage = () => {
    setActiveImageIndex((index) => (index + 1) % galleryImages.length);
  };

  return (
    <main className="min-h-screen bg-slate-200 text-slate-900">
      <section className="border-b border-slate-300 px-5 pb-16 pt-10 sm:px-8 sm:pb-24 sm:pt-14">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            className="text-sm font-medium text-slate-600 transition hover:text-blue-800"
          >
            &larr; Back to projects
          </Link>

          <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
                Automotive Engineering / Mechanical Design
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Double Wishbone Suspension Assembly
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                A detailed CAD assembly of an unequal-length double wishbone
                suspension system, integrating suspension links, steering
                knuckle, coil-over damper, wheel-end components and braking
                system.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {["Siemens NX", "Unequal-length wishbones", "CAD assembly"].map(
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
                href="#assembly"
                className="mt-8 inline-flex border-b border-blue-800 pb-1 text-sm font-semibold text-slate-900 transition hover:text-blue-700"
              >
                Explore the assembly <span className="ml-2">&darr;</span>
              </a>
            </div>

            <figure>
              <ImageButton
                image={assemblyViews[0]}
                onOpen={() => openImage(assemblyViews[0])}
                className="aspect-[1.28] p-2 sm:p-4"
              />
              <figcaption className="mt-3 text-sm text-slate-600">
                {assemblyViews[0].caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading number="01" eyebrow="Project overview" title="Designed as an integrated wheel-corner assembly" />
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              The objective was to develop a detailed 3D assembly of an
              automotive front-corner suspension. The model brings together
              unequal-length control arms, a steering knuckle, coil-over
              shock absorber, wheel hub and rim, and braking components.
              Individual part design and mechanical interfaces support the
              assembly and wheel-end packaging work.
            </p>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {technicalDetails.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[minmax(7rem,0.7fr)_1fr] gap-4 py-4"
              >
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="text-sm font-medium text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="assembly" className="scroll-mt-8 border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="02"
            eyebrow="Complete assembly"
            title="Three views, one integrated system"
            description="Explore the assembly from its isometric, inside-facing and outside-facing perspectives."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {assemblyViews.map((image, index) => (
              <figure key={image.caption} className={index === 0 ? "md:col-span-2 lg:col-span-1" : ""}>
                <ImageButton
                  image={image}
                  onOpen={() => openImage(image)}
                  className="aspect-[1.2] p-3 sm:p-4"
                />
                <figcaption className="mt-3 text-sm text-slate-600">
                  {image.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="03"
            eyebrow="Component breakdown"
            title="The parts behind the assembly"
            description="A closer look at the main suspension, wheel-end and brake-system components represented in the CAD model."
          />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {componentGroups.map((component) => (
              <article key={component.title} className="group">
                <ImageButton
                  image={{
                    src: component.image,
                    alt: component.alt,
                    caption: component.title,
                  }}
                  onOpen={() => openImage({ src: component.image, caption: component.title })}
                  className="aspect-[1.3] p-3"
                />
                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {component.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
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
            eyebrow="Detailed component engineering"
            title="Interfaces, construction and packaging"
          />
          <div className="space-y-16 sm:space-y-20">
            {engineeringDetails.map((detail, index) => (
              <article
                key={detail.title}
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <ImageButton
                    image={{
                      src: detail.image,
                      alt: detail.alt,
                      caption: detail.caption,
                    }}
                    onOpen={() => openImage({ src: detail.image, caption: detail.caption })}
                    className="aspect-[1.35] p-4 sm:p-6"
                  />
                  {detail.secondaryImage && (
                    <figure className="mt-4 grid grid-cols-[0.75fr_1fr] items-center gap-4 border-t border-slate-300 pt-4">
                      <ImageButton
                        image={{
                          src: detail.secondaryImage,
                          alt: detail.secondaryAlt,
                          caption: detail.secondaryCaption,
                        }}
                        onOpen={() =>
                          openImage({
                            src: detail.secondaryImage,
                            caption: detail.secondaryCaption,
                          })
                        }
                        className="aspect-[1.35] p-2"
                      />
                      <figcaption className="text-xs leading-5 text-slate-600">
                        {detail.secondaryCaption}
                      </figcaption>
                    </figure>
                  )}
                  <p className="mt-3 text-xs text-slate-500">{detail.caption}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-800">
                    {detail.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
                    {detail.title}
                  </h3>
                  <p className="mt-5 text-base leading-8 text-slate-600">
                    {detail.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="05"
            eyebrow="Engineering considerations"
            title="Design priorities"
          />
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringConsiderations.map((item, index) => (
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

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            number="06"
            eyebrow="CAD modelling workflow"
            title="From individual parts to complete assembly"
            description="A concise sequence for developing and integrating the model in Siemens NX."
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

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="07"
            eyebrow="Project gallery"
            title="CAD views"
            description="Open any view to inspect it at full size. Use the arrow keys or controls to move between the supplied project images."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image) => (
              <figure key={image.caption}>
                <ImageButton
                  image={image}
                  onOpen={() => openImage(image)}
                  className="aspect-[1.35] p-3"
                />
                <figcaption className="mt-2 text-xs leading-5 text-slate-500">
                  {image.caption}
                </figcaption>
              </figure>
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
            A complete CAD study of suspension and wheel-end integration.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
            This Siemens NX project brings together individual component
            modelling, unequal-length double wishbone architecture, coil-over
            damper construction and brake-system integration in a mechanical
            assembly. The work focuses on CAD design and component positioning;
            performance simulation and physical testing are outside its scope.
          </p>
        </div>
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Project image viewer"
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
            onClick={showPreviousImage}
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
                {activeImageIndex + 1} / {galleryImages.length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={showNextImage}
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
