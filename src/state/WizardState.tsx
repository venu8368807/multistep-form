// WizardState.tsx
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

export type PlanType = "Arcade" | "Advanced" | "Pro";
export type BillingType = "monthly" | "yearly";

interface Addons {
  online: boolean;
  storage: boolean;
  profile: boolean;
}

export interface WizardData {
  name: string;
  email: string;
  phone: string;
  billing: BillingType;
  plan: PlanType | null;
  addons: Addons;
}

// Default state
const defaultState: WizardData = {
  name: "",
  email: "",
  phone: "",
  billing: "monthly",
  plan: "Arcade",
  addons: {
    online: false,
    storage: false,
    profile: false,
  },
};

// Context value type
interface WizardContextType {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  wizard: WizardData;
  update: (data: Partial<WizardData>) => void;
}

// Create context with proper type
const WizardContext = createContext<WizardContextType | undefined>(undefined);

export const WizardProvider = ({ children }: { children: ReactNode }) => {
  const [step, setStep] = useState(1);
  const [wizard, setWizard] = useState<WizardData>(defaultState);

  const update = (data: Partial<WizardData>) =>
    setWizard((prev) => ({ ...prev, ...data }));

  return (
    <WizardContext.Provider value={{ step, setStep, wizard, update }}>
      {children}
    </WizardContext.Provider>
  );
};


export const useWizard = (): WizardContextType => {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error("useWizard must be used within a WizardProvider");
  }
  return context;
};


export const pricing: Record<BillingType, Record<PlanType, number>> = {
  monthly: { Arcade: 10, Advanced: 20, Pro: 30 },
  yearly: { Arcade: 100, Advanced: 200, Pro: 300 },
};

// Helper function to get price safely
export const getPrice = (billing: BillingType, plan: PlanType | null) => {
  if (!plan) return 0; // default if plan is null
  return pricing[billing][plan];
};
