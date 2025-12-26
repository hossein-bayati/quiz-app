import Footer from "./components/Footer";
import Header from "./components/Header";
import Question from "./components/Question";
import Resualts from "./components/Resualts";

import { useAppContext } from "./context/AppContext";

export default function App() {
  const { start, openResults } = useAppContext();
  return (
    <div className=" bg-linear-to-r h-screen from-[#e0eafc] to-[#cfdef3] grid place-items-center font-gulzar">
      {!start ? (
        <Header />
      ) : (
        <div className=" w-[90%] xl:w-[50%] mx-auto h-full flex flex-col justify-center py-4 px-2  ">
          {openResults ? (
            <Resualts />
          ) : (
            <>
              <Question />
              <Footer />
            </>
          )}
        </div>
      )}
    </div>
  );
}
