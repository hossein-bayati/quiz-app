import { useAppContext } from "../context/AppContext";

export default function Header() {
  const { setStart } = useAppContext();

  return (
    <div className=" w-full flex flex-col items-center gap-6 py-4 font-gulzar">
      <div className="flex justify-center">
        <img
          loading="lazy"
          className="w-1/2 md:w-lg"
          src="public/background.webp"
          alt=""
        />
      </div>
      <h1 className=" text-6xl font-bold text-indigo-500 ">کوییز امتیازی</h1>
      <h3 className="text-2xl">اطلاعات خود را محک بزنید</h3>

      <button
        onClick={() => setStart(true)}
        className="bg-indigo-500  px-10 py-4 text-lg rounded-full shadow-sm outline-none  focus:border-2 focus:translate-y-0.5  text-stone-200 cursor-pointer transform hover:bg-indigo-400 transition-colors duration-200 relative"
      >
        <p className="relative top-1  text-white/80 text-2xl">شروع کنید</p>
      </button>
    </div>
  );
}
