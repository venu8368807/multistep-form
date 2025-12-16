import { useWizard } from "../state/WizardState";

const prices = {
  monthly: { Arcade: 9, Advanced: 12, Pro: 15 },
  yearly: { Arcade: 90, Advanced: 120, Pro: 150 },
};

const addonPrice = {
  monthly: { online: 1, storage: 2, profile: 2 },
  yearly: { online: 10, storage: 20, profile: 20 },
};

export default function Summary() {
  const { wizard, setStep } = useWizard();

  const planPrice = wizard.plan ? prices[wizard.billing][wizard.plan] : 0;

  const addons = Object.entries(wizard.addons)
    .filter(([_, v]) => v)
    .map(([key]) => ({
      label:
        key === "online"
          ? "Online service"
          : key === "storage"
            ? "Larger storage"
            : "Customizable profile",
      price: addonPrice[wizard.billing][key as keyof typeof addonPrice.monthly],
    }));

  const total = planPrice + addons.reduce((sum, a) => sum + a.price, 0);

  return (
    <div className="p-10 bg-white 
        md:bg-transparent 
        md:shadow-none 
        shadow-xl 
        rounded-2xl 
        p-6 md:p-0 
        -mt-20 md:mt-0 
        mx-4 md:mx-0 ">


      <h2 className="text-3xl font-bold text-[#02295a]">Finishing up</h2>
      <p className="text-gray-500 mt-2">Double-check everything before confirming.</p>


      <div className="bg-blue-50 p-6 rounded-xl mt-8">

        <div className="flex items-center justify-between">
          <div>
            <p className="font-bold text-[#02295a]">
              {wizard.plan} ({wizard.billing === "monthly" ? "Monthly" : "Yearly"})
            </p>
            <button
              onClick={() => setStep(2)}
              className="underline text-gray-500 text-sm cursor-pointer hover:text-[#473dff]"
            >
              Change
            </button>
          </div>

          <p className="font-bold text-[#02295a]">
            ${planPrice}/{wizard.billing === "monthly" ? "mo" : "yr"}
          </p>
        </div>

        <hr className="border-gray-300 my-4" />


        {addons.map((a) => (
          <div className="flex items-center justify-between mt-3" key={a.label}>
            <p className="text-gray-500 text-sm">{a.label}</p>
            <p className="text-[#02295a] text-sm">
              +${a.price}/{wizard.billing === "monthly" ? "mo" : "yr"}
            </p>
          </div>
        ))}
      </div>


      <div className="flex items-center justify-between mt-8">
        <p className="text-gray-500">
          Total ({wizard.billing === "monthly" ? "per month" : "per year"})
        </p>
        <p className="text-[#473dff] font-bold text-xl">
          +${total}/{wizard.billing === "monthly" ? "mo" : "yr"}
        </p>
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
          onClick={() => setStep(3)}
          className="text-gray-500 cursor-pointer hover:text-[#02295a] px-4 py-2 rounded-lg md:px-0 md:py-0 md:absolute md:bottom-10  md:left-92 xl:left-100"
        >
          Go Back
        </button>

        <button
          onClick={() => setStep(5)}
          className="bg-[#473dff] text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-[#625bff] md:absolute md:bottom-8 md:right-8 xl:right-18"
        >
          Confirm
        </button>
      </div>
    </div>
  );
}
