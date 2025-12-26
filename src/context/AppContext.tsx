import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

const data = [
  {
    question: "آلمان برای شروع جنگ جهانی دوم به کدام کشور حمله کرد؟",
    options: ["ژاپن", "لهستان", "ایران", "فرانسه"],
    correctOption: 1,
    points: 10,
  },
  {
    question: " دیوار برلین در چه سالی فرو ریخت؟",
    options: ["1964", "1999", "1982", "1989"],
    correctOption: 3,
    points: 10,
  },
  {
    question: " رهبر نهضت جنگل چه کسی بود؟",
    options: ["میرزا کوچک خان", "ستارخان", "ایرج میرزا", "سالارخان"],
    correctOption: 0,
    points: 10,
  },
  {
    question: "مظفرالدین شاه قاجار هنگامی که به حکومت رسید چند سال داشت؟",
    options: ["35", "25", "45", "12"],
    correctOption: 2,
    points: 10,
  },
  {
    question: "کدام کشور مجسمه آزادی را به ایالات متحده هدیه داد؟",
    options: ["فرانسه", "ایران", "ایتالیا", "ژاپن"],
    correctOption: 0,
    points: 10,
  },
  {
    question: "منشور کوروش به چه خطی است؟",
    options: ["پشتو", "میخی", "عربی", "همه موارد"],
    correctOption: 1,
    points: 10,
  },
  {
    question: "کدام کشور اولین کشوری بود که به زنان حق رای داد؟",
    options: ["سوییس", "فرانسه", "امریکا", "نیوزیلند"],
    correctOption: 3,
    points: 30,
  },
  {
    question: "بهرام گور پادشاه کدام سلسله بود؟",
    options: ["مادها", "هخامنشیان", "ساسانیان", "صفویان"],
    correctOption: 2,
    points: 20,
  },
  {
    question: " آخرین رهبر شوروی چه کسی بود؟",
    options: ["چرنینکو", "استالین", "خروشچف", "گورباچف"],
    correctOption: 3,
    points: 20,
  },
  {
    question: "پول کاغذی توسط کدام کشور اختراع شد؟",
    options: ["ایران", "فرانسه", "آمریکا", "چین"],
    correctOption: 3,
    points: 30,
  },
  {
    question: "اولین مردمانی که زغال سنگ رو کشف کردند چه کسانی بودند؟",
    options: ["هیچکدام", "ژاپنی ها", "ایرانی ها", "فرانسوی ها"],
    correctOption: 2,
    points: 30,
  },
  {
    question:
      "کدام شاه ایرانی مورد احترام زیاد یونانیان، یهودیان و بابلیان بود؟",
    options: ["داریوش", "کوروش", "خسرو پرویز", "کوروش دوم"],
    correctOption: 1,
    points: 10,
  },
  {
    question: "کدام رئیس جمهور آمریکا پرتاب بمب اتمی به ژاپن را تایید کرد؟",
    options: ["رزولت", "کندی", "ترومن", "نیکسون"],
    correctOption: 2,
    points: 30,
  },
  {
    question: "بریتانیا در چه سالی رسما از اتحادیه اروپا خارج شد؟",
    options: ["2020", "2021", "2024", "1999"],
    correctOption: 0,
    points: 30,
  },
  {
    question: "آیا از این کوییز کوچک لذت بردید؟",
    options: [
      "بله بسیار",
      "بله بسی لذت بخش بود",
      "روحم را جلا بخشید",
      "همه موارد",
    ],
    correctOption: 3,
    points: 20,
  },
];

type answerT = number | null;

type contextT = {
  questions: {
    question: string;
    options: string[];
    correctOption: number;
    points: number;
  }[];
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
  answer: answerT;
  setAnswer: React.Dispatch<React.SetStateAction<answerT>>;
  point: number;
  setPoint: React.Dispatch<React.SetStateAction<number>>;
  start: boolean;
  setStart: React.Dispatch<React.SetStateAction<boolean>>;
  openResults: boolean;
  setOpenResults: React.Dispatch<React.SetStateAction<boolean>>;
};

const AppContextP = createContext<contextT | null>(null);

function AppContext({ children }: { children: ReactNode }) {
  const [questions] = useState(data);
  const [page, setPage] = useState(0);
  const [start, setStart] = useState(false);
  const [answer, setAnswer] = useState<answerT>(null);
  const [point, setPoint] = useState(0);
  const [openResults, setOpenResults] = useState(false);

  return (
    <AppContextP.Provider
      value={{
        questions,
        page,
        setPage,
        answer,
        setAnswer,
        point,
        setPoint,
        start,
        setStart,
        openResults,
        setOpenResults,
      }}
    >
      {children}
    </AppContextP.Provider>
  );
}

function useAppContext(): contextT {
  const context = useContext(AppContextP);
  if (context === null) throw new Error("something is wrong in context");
  return context;
}

export { AppContext, useAppContext };
