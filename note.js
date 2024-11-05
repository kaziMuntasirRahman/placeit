import { useEffect, useState } from "react";
import Separator from "../components/Separator";

const PropertyService = () => {
  const [propertyInfo, setPropertyInfo] = useState([]);

  useEffect(() => {
    fetch('data/propertyServiceInfo.json')
      .then(res => res.json())
      .then(data => setPropertyInfo(data))
  }, [])

  console.log(propertyInfo);

  return (
    <div className="flex flex-col items-center lg:px-[370px]">
      <p className="home-section-title">We are Offering the Best Real Estate</p>
      <h1 className="home-section-heading">Property Services</h1>
      <Separator />
      <div className="border flex flex-wrap">
        {
          propertyInfo?.map((property) =>
            <div
              key={property.id}
              className="h-60 w-[370px] py-[30px] px-[15px] border flex flex-col items-center justify-between text-center "
            >
              `{property.icon}`
              <h1 className="text-[22px]">{property.title}</h1>
              <p className="text-base text-[#666666] leading-[1.7em] font-normal font-yantramanav">{property.description}</p>
            </div>
          )}
      </div>
    </div>
  );
};

export default PropertyService;