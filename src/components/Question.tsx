import { useAppContext } from "../context/AppContext";

export default function Question() {
  const { questions, page, answer, setAnswer, setPoint } = useAppContext();

  const currQuestion = questions[page];

  function handleAnswer(i: number) {
    setAnswer(i);

    if (i === currQuestion.correctOption)
      setPoint((el) => el + currQuestion.points);
  }

  return (
    <main className="flex flex-col gap-5 w-full h-fit items-center ">
      <h1 className="font-semibold text-2xl text-indigo-900">
        {currQuestion.question}
      </h1>

      <progress
        max={14}
        value={page}
        className="w-full progress mt-10"
      ></progress>

      {currQuestion.options.map((el, i) => (
        <div
          key={i}
          className={`w-full h-fit rounded-full  felx flex-col font-semibold hover:bg-indigo-500 border-2 border-indigo-500 shadow-sm cursor-pointer transition-all duration-150 transform hover:translate-x-2 ${
            answer !== null &&
            (i === currQuestion.correctOption
              ? "bg-teal-500 border-2 border-teal-500 hover:bg-teal-500 "
              : "bg-rose-600 border-2 border-rose-600 hover:bg-rose-600")
          } `}
        >
          <button
            disabled={answer !== null}
            className={`w-full h-full px-4 py-3 text-indigo-900 text-right ${
              answer !== null ? "cursor-not-allowed " : "cursor-pointer"
            }`}
            onClick={() => handleAnswer(i)}
          >
            {el}
          </button>
        </div>
      ))}
    </main>
  );
}
