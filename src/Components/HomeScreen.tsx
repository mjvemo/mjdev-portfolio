import { Chessboard } from "./Chessboard";
import { ControlPanel } from "./ControlPanel";

export function HomeScreen() {
  return (
    <>
      <section
        id="home"
        className="flex-1 flex flex-col xl:flex-row gap-4 bg-silver rounded-2xl text-text p-4 md:p-8"
      >
        <div className="flex-3 min-w-0 grid grid-cols-1 lg:grid-cols-2  bg-screen rounded-4xl border-8 border-screen-border p-4 gap-8 px-2 py-4 sm:p-4 md:p-8">
          <div className="min-w-0">
            <p className="font-heading text-lg text-highlight py-4">
              SYSTEM ONLINE / 2026
            </p>
            <h1 className="font-heading text-3xl md:text-4xl py-6 font-bold">
              Hello, I'm MJ!<span className="text-highlight">_</span>
            </h1>
            <p className="text-text">
              I'm a Junior Front-End Developer focused on building responsive
              applications that simplify business operations, with accessibility
              in mind.
            </p>
            <p className="text-text text-lg py-12">
              Explore{" "}
              <span className="font-body font-bold bg-highlight p-1 rounded-sm text-screen">
                Discover Nosara,
              </span>{" "}
              my React and TypeScript tour booking demo
            </p>
            <a
              className="font-heading bg-highlight text-screen text-lg px-10 py-3 rounded-sm inline-block outline-highlight outline-offset-4 focus-visible:ring-2 focus-visible:ring-screen cursor-pointer hover:brightness-90 transition-colors"
              href="#projects"
            >
              VIEW MY WORK
            </a>
          </div>

          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 min-w-0 flex items-center justify-center">
            <Chessboard />
          </div>
          <p className="font-heading text-lg text-highlight">
            REACT / TYPESCRIPT
          </p>
        </div>
        <ControlPanel />
      </section>
    </>
  );
}
