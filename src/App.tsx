import PersonalInfo from "./views/PersonalInfo";
import PlanSelection from "./views/PlanSelection";
import AddOns from "./views/AddOns";
import Summary from "./views/Summary";
import Success from "./views/Success";
import WizardNav from "./views/WizardNav";
import { WizardProvider, useWizard } from "./state/WizardState";

function Steps() {
  const { step } = useWizard();

  return (
    <div className=" md:py-10 xl:py-14 md:px-10 xl:px-20">
      {step === 1 && <PersonalInfo />}
      {step === 2 && <PlanSelection />}
      {step === 3 && <AddOns />}
      {step === 4 && <Summary />}
      {step === 5 && <Success />}
    </div>
  );
}

export default function App() {
  return (
    <WizardProvider>
      <div className="min-h-screen bg-[hsl(218,100%,97%)] flex items-start md:items-center justify-center md:p-10">

        {/* ---- DESKTOP WRAPPER (visible only on md and up) ---- */}
        <div
          className="
            hidden md:grid
            md:w-[980px] md:h-[580px] 
            bg-white rounded-2xl shadow-xl 
            overflow-hidden 
            grid-cols-[300px_1fr]
            relative md:relative
            
          "
        >
          <WizardNav />
          <Steps />
        </div>

        {/* ---- MOBILE VIEW (below md) ---- */}
        <div className="w-full  md:hidden pb-35">
          <WizardNav />
          <Steps />
        </div>

      </div>
    </WizardProvider>
  );
}
