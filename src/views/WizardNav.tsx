import { useWizard } from "../state/WizardState";

export default function WizardNav() {
  const { step } = useWizard();

  const circle = (num: number) =>
    step === num
      ? "w-8 h-8 md:w-10 md:h-10 bg-blue-200 text-[#0A1C7C] font-semibold flex items-center justify-center rounded-full"
      : "w-8 h-8 md:w-10 md:h-10 border border-white text-white flex items-center justify-center rounded-full";

  return (
    <div
      className="
        /* MOBILE (TOP BAR STYLE) */
        bg-[url('/src/assets/images/bg-sidebar-mobile.svg')]
        bg-cover bg-center bg-no-repeat
        w-full h-[180px]
        flex justify-center items-start pt-8
        rounded-none

        /* DESKTOP (LEFT SIDE STYLE) */
        md:bg-[url('/src/assets/images/bg-sidebar-desktop.svg')]
        md:bg-cover md:bg-left md:bg-no-repeat
        md:h-full md:w-full
        md:p-8
        md:flex md:items-start md:justify-start
        md:rounded-tl-xl
        text-white
      "
    >
      {/* MOBILE → row | DESKTOP → column */}
      <div
        className="
          flex md:flex-col
          gap-6 md:gap-8
          items-center md:items-start
        "
      >
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="
              flex flex-col md:flex-row 
              items-center md:items-start 
              gap-1 md:gap-4
            "
          >
            {/* Number Circle */}
            <div className={circle(n)}>{n}</div>

            {/* Text (Desktop Only) */}
            <div className="hidden md:block">
              <p className="text-xs opacity-70">STEP {n}</p>
              <p className="font-bold text-sm uppercase">
                {n === 1 && "Your Info"}
                {n === 2 && "Select Plan"}
                {n === 3 && "Add-ons"}
                {n === 4 && "Summary"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
