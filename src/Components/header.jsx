import reloadIcon from "../assets/reload.png";
import threeDotsIcon from "../assets/threeDots.png";
import styled from "styled-components";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { DataContext } from "../Context/cardData";
import toast from "react-hot-toast";

const Img = styled.img`
  width: 1.5rem;
`;
const Imgg = styled.img`
  width: 1.355rem;
  height: 1.355rem;
`;

const Header = () => {
  const { selectedCompany, setSelectedCompany, resetState } =
    useContext(DataContext);

  const handleReload = () => {
    // window.location.reload();
    resetState();

    // toast("Reset"),
    //   {
    //     position: "top-right",
    //   };
    toast("Reset", {
      duration: 1000,
    });
  };
  const handleSelectCompany = (event) => {
    const selectedValue = event.target.value;
    setSelectedCompany(selectedValue);
  };

  return (
    <div className=" flex items-center h-[10%] px-[2%] bg-[#0197ae] text-white">
      <div className="w-1/2">
        <select
          onChange={handleSelectCompany}
          value={selectedCompany}
          className=" p-2 bg-[#0197ae] font-bold text-[1.2rem] border-none outline-none"
        >
          <option value="PDF">Select Company</option>
          <option value="SuryaPlan">Surya Plan</option>
          <option value="VK">VK</option>
          <option value="Surya">Surya</option>
          <option value="Tatav">Tatav</option>
          <option value="Pehal">Pehal</option>
          <option value="Dsa">Dsa</option>
           <option value="Emrod">Emrod</option>
        </select>
      </div>
      <div className="flex justify-end w-1/2 gap-6 items-center">
        <Imgg
          onClick={() => handleReload()}
          src={reloadIcon}
          alt="Icon not avaibable"
        />
        <Link to={"/options"}>
          <Img src={threeDotsIcon} alt="Icon not avaibable" />
        </Link>
      </div>
    </div>
  );
};
export default Header;
