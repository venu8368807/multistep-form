import check from "../assets/images/icon-checkmark.svg";
import { useWizard } from "../state/WizardState";
import type { BillingType } from "../state/WizardState";


const addonPrice: Record<
  BillingType,
  Record<keyof typeof defaultAddons, number>
> = {
  monthly: { online: 1, storage: 2, profile: 2 },
  yearly: { online: 10, storage: 20, profile: 20 },
};


const defaultAddons = {
  online: false,
  storage: false,
  profile: false,
};

type AddonKey = keyof typeof defaultAddons;

interface Addon {
  key: AddonKey;
  title: string;
  desc: string;
}

export default function AddOns() {
  const { wizard, update, setStep } = useWizard();

  const toggle = (key: AddonKey) =>
    update({ addons: { ...wizard.addons, [key]: !wizard.addons[key] } });

  const addonList: Addon[] = [
    { key: "online", title: "Online service", desc: "Access to multiplayer games" },
    { key: "storage", title: "Larger storage", desc: "Extra 1TB cloud save" },
    { key: "profile", title: "Customizable profile", desc: "Custom theme on your profile" },
  ];

  return (
    <div className="pb-10    bg-white 
        md:bg-transparent 
        md:shadow-none 
        shadow-xl 
        rounded-2xl 
        p-6 md:p-0 
        -mt-20 md:mt-0 
        mx-4 md:mx-0 ">


      <h2 className="text-2xl sm:text-3xl font-bold text-[#02295a]">
        Pick add-ons
      </h2>

      <p className="text-gray-500 mt-2">
        Add-ons help enhance your experience.
      </p>

      {/* Addon Cards */}
      <div className="mt-6 space-y-4">
        {addonList.map((a) => (
          <div
            key={a.key}
            onClick={() => toggle(a.key)}
            className={`
              border rounded-xl px-4 py-4 
              flex items-center justify-between cursor-pointer
              transition-all duration-200
              ${wizard.addons[a.key] ? "border-blue-600 bg-blue-50" : "border-gray-300"}
            `}
          >
            <div className="flex items-center gap-3 sm:gap-4">


              <div
                className={`
                  w-5 h-5 rounded border flex items-center justify-center 
                  ${wizard.addons[a.key] ? "bg-blue-600 border-blue-600" : "border-gray-400"}
                `}
              >
                {wizard.addons[a.key] && <img src={check} className="w-3" />}
              </div>


              <div>
                <p className="font-bold text-[#02295a] text-sm sm:text-base">
                  {a.title}
                </p>
                <p className="text-gray-500 text-xs sm:text-sm">
                  {a.desc}
                </p>
              </div>
            </div>


            <p className="text-blue-600 text-xs sm:text-sm">
              +${addonPrice[wizard.billing][a.key]}/{wizard.billing === "monthly" ? "mo" : "yr"}
            </p>
          </div>
        ))}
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
          onClick={() => setStep(2)}
          className="text-gray-500 hover:text-[#02295a] transition px-4 py-2  md:absolute md:bottom-8 cursor-pointer md:left-92 xl:left-95"
        >
          Go Back
        </button>

        <button
          onClick={() => setStep(4)}
          className="bg-[#02295a] text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-[#01407f] transition md:absolute md:bottom-8 md:right-8 xl:right-18"
        >
          Next Step
        </button>
      </div>
    </div>
  );
}
