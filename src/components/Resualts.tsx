import { useAppContext } from "../context/AppContext";

export default function Resualts() {
  const { point, setPoint, setStart, setOpenResults, setPage, setAnswer } =
    useAppContext();

  function handleRestart() {
    setAnswer(null);
    setPage(0);
    setOpenResults(false);
    setPoint(0);
    setStart(false);
  }

  return (
    <div className=" w-fit mx-auto  bg-indigo-500 rounded-2xl shadow-md text-indigo-100 flex flex-col items-center gap-6 py-10 px-6 font-gulzar">
      <h1 className="md:text-4xl text-3xl">
        تبریک شما با موفقیت کوییز رو به پایان رسوندید🎉
      </h1>

      <span className="text-2xl">
        <span className="font-bold animate-pulse">{point}</span>: امتیاز شما از
        کوییز
      </span>

      <button
        onClick={() => handleRestart()}
        className="px-6 py-2 text-2xl rounded-full bg-indigo-200 hover:bg-indigo-100 transition-all duration-150 cursor-pointer text-indigo-500 mt-10 shadow-sm active:-translate-y-0.5"
      >
        شروع مجدد
      </button>
    </div>
  );
}
