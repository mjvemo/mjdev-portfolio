export function ControlPanel() {
  const slots = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <div className="flex-1 flex flex-col min-w-0">
      <div className="py-4">
        <div className="p-4 bg-screen rounded-sm text-lg xl:px-4 xl:py-7 font-heading text-highlight">
          READY<span>_</span>
        </div>
      </div>
      <nav className="grid grid-cols-2 xl:grid-cols-1 gap-4">
        <a
          href="#home"
          className="bg-dark-olive rounded-sm p-3 text-sm xl:px-4 xl:py-7 xl:text-lg font-heading text-text border border-screen  outline-screen outline-offset-2 focus-visible:ring-2 focus-visible:ring-screen hover:bg-olive-hover hover:text-text transition-colors"
        >
          01 HOME
        </a>

        <a
          href="#projects"
          className="bg-anchor-bg rounded-sm p-3 text-sm xl:px-4 xl:py-7 xl:text-lg font-heading text-screen border border-dark-olive  outline-screen outline-offset-2 focus-visible:ring-2 focus-visible:ring-screen  hover:bg-silver-hover hover:text-screen"
        >
          02 PROJECTS
        </a>

        <a
          href="#about"
          className="bg-anchor-bg rounded-sm p-3 text-sm xl:px-4 xl:py-7 xl:text-lg font-heading text-screen border border-dark-olive  outline-screen outline-offset-2 focus-visible:ring-2 focus-visible:ring-screen  hover:bg-silver-hover hover:text-screen"
        >
          03 ABOUT
        </a>

        <a
          href="#contact"
          className="bg-anchor-bg rounded-sm p-3 text-sm xl:px-4 xl:py-7 xl:text-lg font-heading text-screen border border-dark-olive  outline-screen outline-offset-2 focus-visible:ring-2 focus-visible:ring-screen  hover:bg-silver-hover hover:text-screen"
        >
          04 CONTACT
        </a>
      </nav>
      <div
        aria-hidden="true"
        className="flex flex-row gap-2 rounded-sm mt-auto pt-6 pb-4 justify-center"
      >
        {slots.map(function (slot) {
          return (
            <div key={slot} className="bg-vent-spot h-9 w-4 rounded-sm"></div>
          );
        })}
      </div>
    </div>
  );
}
