import { useAppContext } from "../context/AppContext";

export default function Footer() {
  const { page, setPage, setAnswer, answer, setOpenResults } = useAppContext();

  function handleNextQuestion() {
    if (page === 14) return;
    if (answer) {
      setAnswer(null);
      setPage((el) => el + 1);
    }
  }

  return (
    <div className="w-full rounded-full  flex justify-between px-2 py-4 mt-5">
      {page !== 14 && (
        <button
          disabled={page === 14 || answer === null}
          onClick={() => handleNextQuestion()}
          className="px-7 py-3 rounded-full cursor-pointer bg-indigo-500 hover:bg-indigo-500/70 text-indigo-100 shadow-md font-semibold transform active:-translate-y-0.5 transition-all duration-150"
        >
          بعدی
        </button>
      )}
      {page === 14 && (
        <button
          onClick={() => setOpenResults(true)}
          className="px-7 py-3 rounded-full cursor-pointer bg-indigo-500 hover:bg-indigo-500/70 text-indigo-100 shadow-md font-semibold transform active:-translate-y-0.5 transition-all duration-150"
        >
          دیدن امتیاز
        </button>
      )}
    </div>
  );
}
