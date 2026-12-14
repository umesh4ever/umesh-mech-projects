import { useEffect } from "react";
import cover from "./genevaCover.png";
import partsVideo from "./GenevaParts.mp4";
import workingVideo from "./GenevaWorking.mp4";

const model = new URL("./geneva.glb", import.meta.url).href;

const components = [
  {
    name: "Driving wheel",
    description:
      "The circular driver carries the pin that engages the Geneva wheel during each indexing cycle.",
  },
  {
    name: "Driving pin",
    description:
      "The pin enters a radial slot and transfers motion to the Geneva wheel during engagement.",
  },
  {
    name: "Geneva wheel and slots",
    description:
      "The slotted wheel receives the driving pin and turns through an indexed step as the driver rotates.",
  },
];

const considerations = [
  {
    title: "Pin-slot contact",
    description:
      "The driving pin must engage a radial slot to transfer movement between the driver and the Geneva wheel.",
  },
  {
    title: "Indexed output",
    description:
      "The output wheel advances in discrete steps, with dwell between engagements, rather than rotating continuously.",
  },
  {
    title: "Motion constraints",
    description:
      "Relative contact and component motion restrictions define how the driver and slotted wheel interact in the study.",
  },
  {
    title: "Component alignment",
    description:
      "The relative position of the driving pin and wheel slots is central to the mechanism's motion sequence.",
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

export default function Geneva() {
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
                Mechanism Design / Motion Study
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Geneva Mechanism
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                A Fusion 360 mechanism model exploring how a rotating driver
                produces intermittent, indexed motion at a slotted Geneva
                wheel.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                {["Fusion 360", "Relative contact", "Intermittent motion"].map(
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
                Explore the mechanism <span className="ml-2">&darr;</span>
              </a>
            </div>
            <figure>
              <img
                src={cover}
                alt="Fusion 360 CAD model of a Geneva mechanism showing the slotted wheel and driving cam"
                className="aspect-[1.3] w-full border border-slate-300 bg-slate-100 object-contain p-2 sm:p-4"
              />
              <figcaption className="mt-3 text-sm text-slate-600">
                Geneva mechanism — Fusion 360 model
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
              title="A study of intermittent rotary motion"
            />
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              The project models a Geneva mechanism in Fusion 360 and
              demonstrates its movement through a motion study. Relative
              contact between the driving pin and the wheel slots connects the
              rotating input to the indexed output. The focus is on component
              interaction and constrained mechanism motion.
            </p>
          </div>
          <dl className="divide-y divide-slate-300 border-y border-slate-300">
            {[
              ["Software", "Fusion 360"],
              ["Mechanism", "Geneva drive"],
              ["Project focus", "Component interaction"],
              ["Motion study", "Relative contact"],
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
            title="Inspect the Geneva drive"
            description="Rotate the model to examine the driver, pin and slotted output wheel."
          />
          <model-viewer
            src={model}
            alt="Interactive 3D Geneva mechanism model showing the driving wheel, pin and slotted Geneva wheel"
            camera-controls
            auto-rotate
            className="h-[22rem] w-full border border-slate-700 bg-slate-800 sm:h-[30rem] lg:h-[36rem]"
          ></model-viewer>
          <p className="mt-3 text-sm text-slate-600">
            Interactive Fusion 360 model — drag to rotate and inspect the
            mechanism.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="03"
            eyebrow="Component breakdown"
            title="Three parts define the indexing action"
            description="The supplied CAD model clearly identifies the driver, its pin and the slotted Geneva wheel."
          />
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="border-y border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="04"
            eyebrow="Motion study"
            title="Continuous input, intermittent output"
            description="The working-mechanism video demonstrates how pin-slot engagement turns continuous driver rotation into indexed movement of the Geneva wheel."
          />
          <div className="grid items-start gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
            <VideoCard
              video={workingVideo}
              title="Working mechanism — Motion study"
              description="Observe the driving pin entering a slot, advancing the Geneva wheel and leaving it between indexing steps."
            />
            <div className="border-t border-slate-300 pt-5 lg:mt-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-800">
                Motion sequence
              </p>
              <ol className="mt-4 divide-y divide-slate-300">
                {[
                  "The driving wheel rotates continuously.",
                  "The driving pin engages a radial slot.",
                  "The Geneva wheel advances through an indexed step.",
                  "The output remains between engagements until the next index.",
                ].map((step, index) => (
                  <li
                    key={step}
                    className="flex gap-4 py-3 text-sm leading-6 text-slate-600"
                  >
                    <span className="font-mono text-blue-800">
                      0{index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="mt-14 border-t border-slate-300 pt-10">
            <h3 className="text-xl font-semibold text-slate-900">
              Model breakdown
            </h3>
            <p className="mb-6 mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              The destructured model video provides a closer view of the
              mechanism's individual parts.
            </p>
            <div className="max-w-3xl">
              <VideoCard
                video={partsVideo}
                title="Geneva mechanism — Destructured model"
                description="A component-level view of the driver and Geneva wheel."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            number="05"
            eyebrow="Engineering considerations"
            title="Contact, indexing and motion constraints"
            description="Key design and motion-study considerations for this mechanism."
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

      <section className="border-t border-slate-300 bg-slate-100 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl border-l-2 border-blue-800 pl-6 sm:pl-10">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-800">
            06 / Project conclusion
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            A compact mechanism study built around component interaction.
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
            The project combines Fusion 360 modelling with a motion study
            focused on relative contact between the driving pin and Geneva
            wheel slots. It demonstrates the mechanism's intermittent rotary
            action through an interactive CAD model and video.
          </p>
        </div>
      </section>
    </main>
  );
}