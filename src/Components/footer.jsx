import { useContext } from "react";
import { DataContext } from "../Context/cardData";
const Footer = () => {
  const Data = useContext(DataContext);
  // console.log(Data.data, "Data");

  // const total = Data.data.reduce(
  //   (acc, item) => {
  //     acc.grossWeight += item.grossWeight;
  //     acc.netWeight += item.netWeight;
  //     acc.less += item.less;
  //     acc.rupees += item.rupees;
  //     return acc;
  //   },
  //   {
  //     grossWeight: 0,
  //     netWeight: 0,
  //     less: 0,
  //     rupees: 0,
  //   }
  // );
  const total = Data.data.reduce(
    (acc, item) => {
      acc.grossWeight += parseFloat(item.grossWeight);
      acc.netWeight += parseFloat(item.netWeight);
      acc.less += parseFloat(item.less);
      acc.rupees += parseFloat(item.rupees);
      return acc;
    },
    {
      grossWeight: 0,
      netWeight: 0,
      less: 0,
      rupees: 0,
    }
  );


  return (
    <div className="h-[18%] bg-[#0197ae] px-2 text-white ">
      <div className="border-b-[1px] h-[27%] border-slate-700 w-full flex items-center text-[1.01rem]">
        <p className="font-bold ">
          Total Items : <span>{Data.data.length}</span>
        </p>
      </div>

      <div className="flex justify-center items-center  w-full ">
        <section className="flex flex-col justify-center  w-1/2">
          <p className="">
            G.W.T : <span>{total.grossWeight.toFixed(3)}</span>
          </p>
          <p className="">
            Less : <span> {total.less.toFixed(3)}</span>
          </p>
          <p className="">
            N.W.T : <span>{total.netWeight.toFixed(3)}</span>
          </p>
        </section>
        <section className="flex items-center w-1/2">
          <p className="font-bold">
            RS : <span>{total.rupees.toFixed(3)}</span>
          </p>
        </section>
      </div>
    </div>
  );
};
export default Footer;
