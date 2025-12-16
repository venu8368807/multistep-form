import thankYou from "../assets/images/icon-thank-you.svg";

export default function Success() {
  return (
    <div className="   bg-white 
        md:bg-transparent 
        md:shadow-none 
        shadow-xl 
        rounded-2xl 
        p-6 md:p-0 
        -mt-20 md:mt-0 
        mx-4 md:mx-0">
      <div className="flex flex-col items-center justify-center h-full md:h-[450px] text-center px-4 md:px-0">
        <img src={thankYou} className="w-20 mb-8 mt-4" />

        <h2 className="text-3xl font-bold text-[#02295a]">Thank you!</h2>

        <p className="text-gray-500 mt-4 max-w-sm leading-relaxed">
          Thanks for confirming your subscription! We hope you enjoy using our platform.
          If you ever need support, please feel free to email us.
        </p>
      </div>
    </div>
  );
}
