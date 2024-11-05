import { useEffect, useState } from "react";
import Separator from "../components/Separator";
import { GiSpookyHouse, GiGreenhouse } from "react-icons/gi"; // Importing React Icons
import { BsHouseLockFill } from "react-icons/bs";
import { FaUsers, FaChartLine, FaClipboardCheck } from "react-icons/fa"; // Add more icons as necessary

const iconMap = {
  GiSpookyHouse,
  GiGreenhouse,
  BsHouseLockFill,
  FaUsers,
  FaChartLine,
  FaClipboardCheck
};

const PropertyService = () => {
  const [propertyInfo, setPropertyInfo] = useState([]);

  useEffect(() => {
    fetch('data/propertyServiceInfo.json')
      .then(res => res.json())
      .then(data => setPropertyInfo(data));
  }, []);

  return (
    <div className="flex flex-col items-center lg:px-[370px]">
      <p className="home-section-title">We are Offering the Best Real Estate</p>
      <h1 className="home-section-heading">Property Services</h1>
      <Separator />
      <div className="flex justify-between flex-wrap">
        {
          propertyInfo.map((property) => {
            const IconComponent = iconMap[property.icon];
            return (
              <div
                key={property.id}
                className="h-60 w-[370px] py-[30px] px-[15px] border flex flex-col items-center justify-center text-center mb-7 group hover:border-primaryColor transition-all duration-150"
              >
                {IconComponent && <IconComponent className="text-6xl mb-4 group-hover:text-primaryColor transition-all duration-300" />}
                <h1 className="text-[22px] mb-2 font-bold hover:text-primaryColor transition-all duration-300 cursor-pointer">{property.title}</h1>
                <p className="text-base text-[#666666] leading-[1.3em] font-light font-yantramanav px-7">{property.description}</p>
              </div>
            );
          })
        }
      </div>
    </div>
  );
};

export default PropertyService;
