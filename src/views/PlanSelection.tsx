import arcade from "../assets/images/icon-arcade.svg";
import advanced from "../assets/images/icon-advanced.svg";
import pro from "../assets/images/icon-pro.svg";
import { useWizard } from "../state/WizardState";
import type { PlanType, BillingType } from "../state/WizardState";

const prices: Record<BillingType, Record<PlanType, number>> = {
  monthly: { Arcade: 9, Advanced: 12, Pro: 15 },
  yearly: { Arcade: 90, Advanced: 120, Pro: 150 },
};

export default function PlanSelection() {
  const { wizard, update, setStep } = useWizard();

  const choosePlan = (p: PlanType) => update({ plan: p });

  const planOptions: { name: PlanType; icon: string }[] = [
    { name: "Arcade", icon: arcade },
    { name: "Advanced", icon: advanced },
    { name: "Pro", icon: pro },
  ];

  return (
    <div
      className="
        bg-white md:bg-transparent 
        md:shadow-none shadow-xl
        rounded-2xl 
        p-6 md:p-0 
        -mt-20 md:mt-0 
        mx-4 md:mx-0 
         md:pb-0
       
      "
    >


      <h2 className="text-3xl font-bold text-[#02295a]">Select your plan</h2>
      <p className="text-gray-500 mt-2 md:mb-8">
        You have the option of monthly or yearly billing.
      </p>


      <div className="mt-6 space-y-4 md:grid md:grid-cols-3 md:gap-4 md:space-y-0 md:mb-10">
        {planOptions.map((p) => (
          <div
            key={p.name}
            onClick={() => choosePlan(p.name)}
            className={`
              border rounded-xl p-4 cursor-pointer
              flex gap-4 items-center md:block
              ${wizard.plan === p.name ? "border-[#473dff] bg-blue-50" : "border-gray-300"}
            `}
          >
            <img src={p.icon} className="w-12" />

            <div className="md:mt-8">
              <p className="font-bold text-[hsl(213,96%,18%)]">{p.name}</p>

              <p className="text-gray-500 text-sm mt-1">
                ${prices[wizard.billing][p.name]}/{wizard.billing === "monthly" ? "mo" : "yr"}
              </p>

              {wizard.billing === "yearly" && (
                <p className="text-[hsl(213,96%,18%)] font-normal text-xs mt-1">2 months free</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Billing Toggle */}
      <div className="bg-blue-50 p-3 rounded-lg flex justify-center gap-6 mt-6">
        <span className={`${wizard.billing === "monthly" ? "text-[#02295a]" : "text-gray-400"}`}>
          Monthly
        </span>

        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={wizard.billing === "yearly"}
            onChange={() =>
              update({ billing: wizard.billing === "monthly" ? "yearly" : "monthly" })
            }
            className="hidden"
          />
          <div className="w-12 h-6 bg-[#02295a] rounded-full relative">
            <div
              className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-all
                ${wizard.billing === "yearly" ? "right-[2px]" : "left-[2px]"}
              `}
            ></div>
          </div>
        </label>

        <span className={`${wizard.billing === "yearly" ? "text-[#02295a]" : "text-gray-400"}`}>
          Yearly
        </span>
      </div>


      <div
        className="
          fixed bottom-0 left-0 w-full md:static md:w-auto
          flex justify-between items-center
          
          bg-white md:bg-transparent
          p-4 md:p-0
          shadow-md md:shadow-none
          z-20
          
        "
      >
        <button
          onClick={() => setStep(1)}
          className="text-gray-500 hover:text-[#02295a] cursor-pointer  md:absolute md:bottom-10 md:left-92 xl:left-100"
        >
          Go Back
        </button>

        <button
          onClick={() => setStep(3)}
          className="bg-[#02295a] text-white px-6 py-3 rounded-lg cursor-pointer md:absolute md:bottom-8 md:right-8 xl:right-18"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}
