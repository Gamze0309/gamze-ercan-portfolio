import { SECTION_IDS } from "../constants";

const Information = () => {
  return (
    <div
      id={SECTION_IDS.INFORMATION}
      className="section-container bg-green justify-center"
    >
      <div className="info-decoration-circle top-32 left-10 w-32 h-32 bg-light animate-pulse"></div>
      <div className="info-decoration-circle bottom-10 right-10 w-48 h-48 bg-yellow"></div>
      <div
        className="info-decoration-star top-24 right-1/4 text-3xl text-yellow opacity-80 animate-bounce"
        aria-hidden="true"
      >
        ★
      </div>
      <div
        className="info-decoration-star bottom-32 left-20 text-xl text-light opacity-60 animate-pulse"
        aria-hidden="true"
      >
        ★
      </div>
      <div
        className="info-decoration-star top-1/3 left-10 text-lg text-orange opacity-70"
        aria-hidden="true"
      >
        ★
      </div>

      <div className="container mx-auto lg:px-16 relative z-10">
        <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-12 mb-4">
          <div className="flex-1 text-center md:text-right space-y-2 md:space-y-4">
            <h2 className="info-subsection-title">Ownership</h2>
            <p className="info-subsection-text">
              I take ownership of the full product lifecycle, from architecture
              and implementation to experimentation and continuous improvement.
              On SlaTrap, I work independently to design, publish, and maintain
              an open-source npm package.
            </p>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2 md:space-y-4">
            <h2 className="info-subsection-title">Adaptability</h2>
            <p className="info-subsection-text">
              I adapt quickly to new languages and frameworks. At Huawei, I
              delivered production interface components in Rust with the Druid
              library, and I keep exploring AI-assisted tools to work more
              efficiently.
            </p>
          </div>
        </div>

        <div
          className="relative flex justify-center py-2 md:hidden"
          aria-hidden="true"
        >
          <div className="w-px h-16 bg-dark/30" />
        </div>
        <div
          className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-px bg-dark/30"
          aria-hidden="true"
        >
          <span className="absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-orange ring-4 ring-yellow" />
          <span className="absolute left-1/2 top-3/4 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-orange ring-4 ring-yellow" />
        </div>

        <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-12 mb-4">
          <div className="flex-1 text-center md:text-right space-y-2 md:space-y-4">
            <h2 className="info-subsection-title">Quality &amp; Reliability</h2>
            <p className="info-subsection-text">
              I value clean, reliable software. I write unit tests to protect
              core functionality and prevent regressions, and I look for root
              causes rather than patching symptoms. I also care about building
              software that stays fast as it grows.
            </p>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2 md:space-y-4">
            <h2 className="info-subsection-title">Collaboration</h2>
            <p className="info-subsection-text">
              I focus on open-source work, building and maintaining SlaTrap.
              Previously, I collaborated with cross-functional teams and
              customers through code reviews and agile practices. I also
              volunteer biweekly in Trondheim while learning Norwegian.
            </p>
          </div>
        </div>

        <div
          className="relative flex justify-center py-2 md:hidden"
          aria-hidden="true"
        >
          <div className="w-px h-16 bg-dark/30" />
        </div>

        <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-12">
          <div className="flex-1 text-center md:text-right space-y-2 md:space-y-4">
            <h2 className="info-subsection-title">Growth</h2>
            <p className="info-subsection-text">
              I started building professional experience during my studies,
              through internships including one at Havelsan. I keep growing by
              taking on problems I have not solved before.
            </p>
          </div>

          <div className="flex-1 text-center md:text-left space-y-2 md:space-y-4">
            <h2 className="info-subsection-title">Foundations</h2>
            <p className="info-subsection-text">
              I graduated from Karadeniz Technical University with the
              second-highest GPA in my department. I bring that discipline into
              agile teams and collaborative Git workflows.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Information;
