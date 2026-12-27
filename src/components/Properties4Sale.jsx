import { useEffect, useState } from "react";
import PropertiesForSaleCart from "./PropertiesForSaleCart";
import Separator from "./Separator";

const Properties4Sale = () => {
  const [propertyForSaleData, setPropertyForSaleData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [listingType, setListingType] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [minBedrooms, setMinBedrooms] = useState("0");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    fetch('data/PropertiesForSale.json')
      .then(res => res.json())
      .then(data => setPropertyForSaleData(data))
      .finally(() => setIsLoading(false))
  }, [])

  const visibleProperties = propertyForSaleData
    .filter((property) => {
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery = query === "" ||
        property.title.toLowerCase().includes(query) ||
        property.location.toLowerCase().includes(query);
      const matchesType = listingType === "All" || property.saleOrRent === listingType;
      const matchesBedrooms = Number(property.bedrooms) >= Number(minBedrooms);
      const matchesPrice = maxPrice === "" || Number(property.price) <= Number(maxPrice);
      return matchesQuery && matchesType && matchesBedrooms && matchesPrice;
    })
    .sort((a, b) => {
      if (sortOrder === "price-asc") return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      return 0;
    });

  const hasActiveFilters = searchQuery !== "" || listingType !== "All" || sortOrder !== "default" || minBedrooms !== "0" || maxPrice !== "";

  const clearFilters = () => {
    setSearchQuery("");
    setListingType("All");
    setSortOrder("default");
    setMinBedrooms("0");
    setMaxPrice("");
  };

  return (
    <div className="flex flex-col items-center text-center mt-[85px] mb-[60px] px-[370px]">
      <p className="home-section-title">Our Featured Properties For Sale and Rent</p>
      <h2 className="home-section-heading">Properties For Sale & Rent</h2>
      <Separator />

      <div className="flex flex-wrap items-end justify-center gap-4 mb-10 w-full">
        <label className="form-control w-[250px] text-start">
          <div className="label">
            <span className="label-text text-[#1a1d1f] text-xs font-bold mb-[5px]">SEARCH</span>
          </div>
          <input
            type="text"
            placeholder="Search by name or location"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input w-full border border-gray-300 focus:border-primaryColor outline-none focus:outline-none rounded-none"
          />
        </label>

        <label className="form-control w-[250px] text-start">
          <div className="label">
            <span className="label-text text-[#1a1d1f] text-xs font-bold mb-[5px]">LISTING TYPE</span>
          </div>
          <select
            value={listingType}
            onChange={(e) => setListingType(e.target.value)}
            className="select w-full border border-gray-300 focus:border-primaryColor outline-none focus:outline-none rounded-none"
          >
            <option value="All">All</option>
            <option value="Sale">For Sale</option>
            <option value="Rent">For Rent</option>
          </select>
        </label>

        <label className="form-control w-[250px] text-start">
          <div className="label">
            <span className="label-text text-[#1a1d1f] text-xs font-bold mb-[5px]">SORT BY PRICE</span>
          </div>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="select w-full border border-gray-300 focus:border-primaryColor outline-none focus:outline-none rounded-none"
          >
            <option value="default">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>

        <label className="form-control w-[250px] text-start">
          <div className="label">
            <span className="label-text text-[#1a1d1f] text-xs font-bold mb-[5px]">MIN BEDROOMS</span>
          </div>
          <select
            value={minBedrooms}
            onChange={(e) => setMinBedrooms(e.target.value)}
            className="select w-full border border-gray-300 focus:border-primaryColor outline-none focus:outline-none rounded-none"
          >
            <option value="0">Any</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </label>

        <label className="form-control w-[250px] text-start">
          <div className="label">
            <span className="label-text text-[#1a1d1f] text-xs font-bold mb-[5px]">MAX PRICE ($)</span>
          </div>
          <input
            type="number"
            min="0"
            placeholder="Any price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="input w-full border border-gray-300 focus:border-primaryColor outline-none focus:outline-none rounded-none"
          />
        </label>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="btn rounded-none border border-gray-300 bg-white text-[#1a1d1f] hover:border-primaryColor hover:text-primaryColor"
          >
            Clear Filters
          </button>
        )}
      </div>

      <p className="text-sm text-[#777777] font-yantramanav mb-6">
        {isLoading
          ? "Loading properties..."
          : `Showing ${visibleProperties.length} of ${propertyForSaleData.length} properties`}
      </p>

      {isLoading ? (
        <span className="loading loading-spinner loading-lg text-primaryColor"></span>
      ) : visibleProperties.length === 0 ? (
        <p className="text-[#777777] font-yantramanav py-10">
          No properties match your search. Try a different keyword or listing type.
        </p>
      ) : (
        <section className="flex flex-wrap justify-between gap-y-20">
          {
            visibleProperties.map((property) =>
              <PropertiesForSaleCart property={property} key={property.id} />
            )
          }
        </section>
      )}
    </div>
  );
};

export default Properties4Sale;
