import { useForm } from "react-hook-form";
import { useWizard } from "../state/WizardState";
import './PersonalInfo.css'

interface Inputs {
  name: string;
  email: string;
  phone: string;
}

export default function PersonalInfo() {
  const { wizard, update, setStep } = useWizard();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: {
      name: wizard.name,
      email: wizard.email,
      phone: wizard.phone,
    },
  });

  const onSubmit = (data: Inputs) => {
    update(data);
    setStep(2);
  };

  return (
    <div
      className="
        bg-white 
        md:bg-transparent 
        md:shadow-none 
        shadow-xl 
        rounded-2xl 
        p-6 md:p-0 
        -mt-20 md:mt-0 
        mx-4 md:mx-0
        
      "
    >
      <form onSubmit={handleSubmit(onSubmit)}>


        <h2 className="text-2xl md:text-3xl font-bold text-[hsl(213,96%,18%)]">
          Personal info
        </h2>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Please provide your name, email address, and phone number.
        </p>


        <div className="mt-4">
          <label htmlFor="name" className="font-semibold text-sm">Name</label>
          <input
            id="name"
            placeholder="e.g. Stephen King"
            {...register("name", {
              required: "Name is required",
              pattern: {
                value: /^[A-Za-z\s'-]{3,50}$/,
                message: "Invalid name",
              },
            })}
            className="placeholder-strong w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>


        <div className="mt-4">
          <label htmlFor="email" className="font-semibold text-sm">Email Address</label>
          <input
            id="email"
            placeholder="e.g. stephenking@lorem.com"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
            })}
            className="placeholder-strong w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>


        <div className="mt-4">
          <label htmlFor="phone" className="font-semibold text-sm">Phone Number</label>
          <input
            id="phone"
            type="tel"
            placeholder="e.g. +1 234 567 890"
            {...register("phone", {
              required: "Phone number required",
              pattern: {
                value: /^\+?\d{1,3}?[- ]?\d{7,15}$/,
                message: "Invalid mobile number",
              },
            })}
            onKeyPress={(e) => {
              if (!/[0-9+ ]/.test(e.key)) e.preventDefault();
            }}
            className="placeholder-strong w-full mt-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>


        <div
          className="
    fixed bottom-0 left-0 w-full flex justify-end
    bg-white p-4 shadow-lg
    md:absolute md:bottom-8 md:right-8 xl:right-18 md:w-auto md:bg-transparent md:shadow-none
  "
        >
          <button
            type="submit"
            className="bg-[#02295a] text-white px-6 py-3 rounded-lg cursor-pointer"
          >
            Next Step
          </button>
        </div>
      </form>
    </div>
  );
}
