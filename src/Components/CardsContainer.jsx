// import { useContext, useState } from "react";
// import scannerIcon from "../assets/scanner.png";
// import logo from "../assets/logo.png";
// import deleteIcon from "../assets/delete.png";
// import { Link, Outlet } from "react-router-dom";
// import { DataContext } from "../Context/cardData";
// import styled from "styled-components";
// import toast from "react-hot-toast";

// const Img = styled.img`
//   height: 1.7rem;
//   aspect-ratio: 1;
// `;

// const CardsContainer = () => {
//   const [selectedForDeletion, setSelectedForDeletion] = useState(null);

//   const ScannedData = useContext(DataContext);
//   const CardData = ScannedData.data;
//   const { setSelectedBox, removeData } = useContext(DataContext);

//   const handleDeleteIconClick = (index) => {
//     setSelectedForDeletion(index);
//   };

//   const deleteCard = () => {
//     if (selectedForDeletion !== null) {
//       removeData(selectedForDeletion);
//       setSelectedBox(0);
//       setSelectedForDeletion(null);
//       toast.error("Card Deleted");
//     }
//   };

//   return (
//     <div className="h-[72%] bg-[#eaeaea]  flex flex-col gap-1 relative px-3 pt-1">
//       <div className="grid my-1 place-items-center">
//         <Link
//           className="  bg-[#0197ae] text-white font-bold px-6 p-2 rounded-[.5rem] "
//           to={"/enter-manually"}
//         >
//           Enter Manually
//         </Link>
//       </div>

//       <div className="flex flex-col gap-2 overflow-y-scroll">
//         {CardData.map((data, index) => (
//           <div
//             className="bg-white border-[1px] items-center border-black flex justify-evenly py-[.2rem] rounded-[.3rem]"
//             key={index}
//           >
//             <Img
//               onClick={() => handleDeleteIconClick(index)}
//               src={deleteIcon}
//               alt="icon not found"
//             />

//             <p className="flex flex-col items-center">
//               GWT : <span className="font-bold">{data.grossWeight}</span>
//             </p>
//             <p className="flex flex-col items-center">
//               NWT : <span className="font-bold">{data.netWeight}</span>
//             </p>
//             <p className="flex flex-col items-center">
//               Less : <span className="font-bold">{data.less}</span>
//             </p>
//             <p className="flex flex-col items-center">
//               Rs : <span className="font-bold">{data.rupees}</span>
//             </p>
//           </div>
//         ))}
//       </div>
//       {selectedForDeletion !== null ? (
//         <div className="fixed top-0 left-0 w-full h-screen ">
//           <div
//             className="h-[90%] opacity-[0.6] bg-black"
//             onClick={() => setSelectedForDeletion(null)}
//           ></div>
//           <button
//             onClick={deleteCard}
//             className="h-[10%] w-full p-2 bg-red-600 text-white font-bold text-[1.1rem]"
//           >
//             Delete
//           </button>
//         </div>
//       ) : null}

//       <Link to={"scanner"}>
//         <button className="p-[6px] bg-[#0197ae]  rounded-full absolute bottom-7 right-7">
//           <img className="w-[2.2rem]" src={scannerIcon} alt="icon not found" />
//         </button>
//       </Link>
//       <Outlet />
//     </div>
//   );
// };

// export default CardsContainer;

import { useContext, useState } from "react";
import scannerIcon from "../assets/scanner.png";
import deleteIcon from "../assets/delete.png";
import logo from "../assets/logo.png";
import { Link, Outlet } from "react-router-dom";
import { DataContext } from "../Context/cardData";
import styled from "styled-components";
import toast from "react-hot-toast";

const Img = styled.img`
  height: 1.7rem;
  aspect-ratio: 1;
`;

const CardsContainer = () => {
  const [selectedForDeletion, setSelectedForDeletion] = useState(null);

  const ScannedData = useContext(DataContext);
  const CardData = ScannedData.data;
  const { setSelectedBox, removeData } = useContext(DataContext);

  const [cardIndex, setCardIndex] = useState(null);
  const handleDeleteIconClick = (index) => {
    setSelectedForDeletion(index);
    setCardIndex(index);
  };

  const deleteCard = () => {
    if (selectedForDeletion !== null) {
      removeData(selectedForDeletion);
      setSelectedBox(0);
      setSelectedForDeletion(null);
      toast.error("Card Deleted");
      setCardIndex(-1);
    }
  };

  const [showHomeScreen, setshowHomeScreen] = useState(true);

  setTimeout(() => {
    setshowHomeScreen(false);
  }, 2000);

  return (
    <div className="h-[72%] bg-[#eaeaea]  flex flex-col gap-1 relative px-3 pt-1">
      {showHomeScreen ? (
        <div className="h-screen z-50 grid place-items-center w-full top-0 left-0 right-0 bg-[#eaeaea] fixed">
          <div className="h-[80%] w-full flex flex-col justify-evenly items-center">
            <img src={logo} className="h-[60%]" alt="" />
            <p className="font-bold text-[1.3rem]">Akash Jewellers</p>
          </div>
        </div>
      ) : null}
      <div className="grid my-1 place-items-center">
        <Link
          className="  bg-[#0197ae] text-white font-bold px-6 p-2 rounded-[.5rem] "
          to={"/enter-manually"}
        >
          Enter Manually
        </Link>
      </div>
      <div className="flex flex-col gap-2 overflow-y-scroll">
        {CardData.map((data, index) => (
          <div
            style={{
              border: index === cardIndex ? "2px solid red" : "1px solid black",
            }}
            className="border-[1px] items-center border-black flex justify-evenly py-[.2rem] rounded-[.3rem]"
            key={index}
          >
            <Img
              onClick={() => handleDeleteIconClick(index)}
              src={deleteIcon}
              alt="icon not found"
            />

            <p className="flex flex-col items-center">
              GWT : <span className="font-bold">{data.grossWeight}</span>
            </p>
            <p className="flex flex-col items-center">
              NWT : <span className="font-bold">{data.netWeight}</span>
            </p>
            <p className="flex flex-col items-center">
              Less : <span className="font-bold">{data.less}</span>
            </p>
            <p className="flex flex-col items-center">
              Rs : <span className="font-bold">{data.rupees}</span>
            </p>
          </div>
        ))}
      </div>
      {selectedForDeletion !== null ? (
        <div className="fixed top-0 left-0 w-full  h-screen">
          <div
            className="h-[90%] opacity-[0.6] bg-black"
            // onClick={() => setSelectedForDeletion(null); setCardIndex(-1);}
            onClick={() => {
              setSelectedForDeletion(null);
              setCardIndex(-1);
            }}
          ></div>
          <button
            onClick={deleteCard}
            className="h-[10%] w-full p-2 bg-red-600 text-white font-bold text-[1.1rem]"
          >
            Delete
          </button>
        </div>
      ) : null}

      <Link to={"scanner"}>
        <button className="border-2 border-black p-[6px] bg-[#0197ae] rounded-full absolute bottom-7 right-7">
          <img className="w-[2.2rem]" src={scannerIcon} alt="icon not found" />
        </button>
      </Link>
      <Outlet />
    </div>
  );
};

export default CardsContainer;
