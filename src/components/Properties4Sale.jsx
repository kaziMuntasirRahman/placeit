import { useEffect, useState } from "react";
import PropertiesForSaleCart from "./PropertiesForSaleCart";
import Separator from "./Separator";

const Properties4Sale = () => {
  const [propertyForSaleData, setPropertyForSaleData] = useState([]);

  useEffect(() => {
    fetch('data/propertiesForSale.json')
      .then(res => res.json())
      .then(data => setPropertyForSaleData(data))
  }, [])

  return (
    <div className="flex flex-col items-center text-center mt-[85px] mb-[60px] px-[370px]">
      <p className="home-section-title">Our Featured Properties For Sale and Rent</p>
      <h2 className="home-section-heading">Properties For Sale & Rent</h2>
      <Separator />

      <section className="flex flex-wrap justify-between gap-y-20">
        {
          propertyForSaleData.map((property, index) =>
            <PropertiesForSaleCart property={property} key={property.id} />
          )
        }
      </section>
    </div>
  );
};

export default Properties4Sale;