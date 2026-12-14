import { useEffect } from "react";
import cover from "./cmmCover.png";
import partsVideo from "./GantryCMMParts.mp4";
import workingVideo from "./GantryCMMWorking.mp4";

const model = new URL("./cmm.glb", import.meta.url).href;

const components = [
  {
    name: "Foundation",
    description:
      "The base structure supports the machine layout and provides the platform beneath the measurement area.",
  },
  {
    name: "Guideways",
    description:
      "The parallel guideways define the travel path for the gantry across the open workspace.",
  },
  {
    name: "Gantry beam",
    description:
      "The bridge-like beam spans the working area and carries the moving carriage assembly.",
  },
  {
    name: "Carriage and ram",
    description:
      "The carriage travels along the beam while the ram supports the measuring probe assembly.",
  },
  {
    name: "Measuring probe",
    description:
      "The probe is positioned by the machine structure to reach points on a workpiece during measurement.",
  },
  {
    name: "Computerized controller",
    description:
      "The controller represents the machine's control interface within the overall CMM system.",
  },
];

const considerations = [
  {
    title: "Machine architecture",
    description:
      "The gantry layout spans the measurement area while leaving the workspace open for large components.",
  },
  {
    title: "Axis movement",
    description:
      "The guideways, beam and ram arrangement establishes the intended movement of the probe through the working space.",
  },
  {
    title: "Structural arrangement",
    description:
      "The foundation, uprights and overhead beam form the supporting frame around the measurement area.",
  },
  {
    title: "Motion restrictions",
    description:
      "Assembly motion restrictions keep the model's moving elements within their intended paths.",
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

function VideoCard({ video, title, description }) {
  return (
    <figure>
      <video
        controls
        playsInline
        preload="metadata"
        poster={cover}
        className="aspect-video w-full border border-slate-300 bg-slate-900"
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <figcaption className="mt-4">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      </figcaption>
    </figure>
  );
}

export default function Cmm() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-slate-200 text-slate-900">
      <section className="border-b border-slate-300 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
                Metrology / CAD and Motion
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Gantry Coordinate Measuring Machine
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                A Fusion 360 model exploring the architecture of a large-scale
                coordinate measuring machine, its multi-part structure and
                probe-carrying gantry.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {["Fusion 360", "Gantry CMM", "Assembly and motion"].map(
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
              <img
                src={cover}
                alt="CAD rendering of a gantry coordinate measuring machine with bridge, guideways and measuring probe"
                className="aspect-[1.3] w-full border border-slate-300 bg-slate-100 object-contain p-2 sm:p-4"
              />
              <figcaption className="mt-3 text-sm text-slate-600">
                Gantry CMM — Fusion 360 model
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
              title="A large-format CMM architecture"
            />
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              This project models a gantry coordinate measuring machine in
              Fusion 360. Its purpose was to practise complex multi-part
              modelling and assembly while exploring motion restrictions for
              the moving structure. The bridge arrangement creates an open
              measurement space, with the probe carried by the gantry assembly.
            </p>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {[
              ["Software", "Fusion 360"],
              ["Machine type", "Gantry coordinate measuring machine"],
              ["Project focus", "Multi-part CAD assembly"],
              ["Motion work", "Assembly motion restrictions"],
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
            eyebrow="Interactive CAD model"
            title="Explore the gantry assembly"
            description="Rotate the model and inspect the machine layout from different viewpoints."
          />
          <model-viewer
            src={model}
            alt="Interactive 3D model of a gantry coordinate measuring machine"
            camera-controls
            auto-rotate
            className="h-[22rem] w-full border border-slate-700 bg-slate-800 sm:h-[30rem] lg:h-[36rem]"
          ></model-viewer>
          <p className="mt-3 text-sm text-slate-600">
            Interactive Fusion 360 model — drag to rotate and use controls to
            inspect the structure.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            number="03"
            eyebrow="Engineering overview"
            title="How the gantry CMM is arranged"
            description="A coordinate measuring machine uses a probe to inspect the geometry of a workpiece."
          />
          <div className="space-y-5 text-base leading-7 text-slate-600">
            <p>
              In a gantry arrangement, a bridge spans the work area and moves
              along the supporting guideways. The carriage and ram carry the
              measuring probe across the open workspace, making the layout
              suitable for accommodating large parts.
            </p>
            <p>
              The CAD model brings the supporting foundation, guideways,
              bridge, probe assembly and controller into one machine-level
              representation. It is a design and assembly study; no measurement
              accuracy or performance validation is claimed.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="04"
            eyebrow="Component breakdown"
            title="Six elements of the machine"
            description="The model illustrates how the frame, moving structure and measurement hardware come together."
          />
          <div className="grid gap-x-6 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {components.map((component, index) => (
              <article
                key={component.name}
                className="border-t border-slate-300 py-5 sm:px-5 sm:py-6 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="text-xs font-semibold tracking-widest text-blue-800">
                  0{index + 1}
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

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="05"
            eyebrow="Engineering considerations"
            title="Structure, travel and constrained motion"
            description="Design considerations represented by the model, not claims of measurement or motion validation."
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

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="06"
            eyebrow="Video demonstrations"
            title="Assembly breakdown and mechanism"
            description="The existing videos show the model components and the gantry's working arrangement."
          />
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <VideoCard
              video={partsVideo}
              title="Gantry CMM — Destructured model"
              description="A component-level view of the multi-part machine model."
            />
            <VideoCard
              video={workingVideo}
              title="Gantry CMM — Working mechanism"
              description="A demonstration of the moving gantry and probe arrangement."
            />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-300 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl border-l-2 border-blue-800 pl-6 sm:pl-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
            07 / Project conclusion
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            A multi-part study of large-scale measurement machine architecture.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
            The project combines Fusion 360 modelling, gantry CMM component
            layout and assembly motion restrictions. It developed experience
            with complex assemblies and communicating machine architecture
            through an interactive CAD model and demonstrations.
          </p>
        </div>
      </section>
    </main>
  );
}