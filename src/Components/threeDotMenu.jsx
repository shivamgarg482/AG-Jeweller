import { Link } from "react-router-dom";
import GeneratePDF from "../Services/generatePDF";
import { useContext, useState } from "react";
import { DataContext } from "../Context/cardData";
import toast from "react-hot-toast";

const ThreeDotMenu = () => {
  const [generateFile, setGenerateFile] = useState(false);

  return (
    <div className=" fixed bottom-0 left-0 w-full h-screen ">
      <Link to={"/"}>
        <div className="h-[82%] opacity-[0.6] bg-black"></div>
      </Link>
      <div className="h-[18%] bg-white font-bold">
        <button
          onClick={() => {
            setGenerateFile(true);
            toast.success("PDF Generated");
          }}
          className="h-1/2 grid place-items-center text-[1.15rem] w-full"
        >
          Save as Pdf 💾
        </button>
        {generateFile ? <GeneratePDF /> : null}

        <Link to="/settings">
          <button className="h-1/2 grid place-items-center text-[1.15rem] w-full border-t-[1px] border-black">
            Settings ⚙️
          </button>
        </Link>
      </div>
    </div>
  );
};
export default ThreeDotMenu;
