import { useEffect, useState } from "react";
import { BiLogoGmail } from "react-icons/bi";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { FaEarthAmericas } from "react-icons/fa6";
import Separator from "./Separator";

const BestAgents = () => {
  const [agents, setAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetch('data/bestAgents.json')
      .then(res => res.json())
      .then(data => setAgents(data))
      .finally(() => setIsLoading(false))
  }, []);

  const visibleAgents = agents.filter((agent) => {
    const query = searchQuery.trim().toLowerCase();
    return query === "" ||
      agent.name.toLowerCase().includes(query) ||
      agent.occupation.toLowerCase().includes(query);
  });

  return (
    <div className="flex flex-col items-center text-center mt-[85px] mb-[60px] px-[370px]">
      <p className="home-section-title">Meet Our Agents</p>
      <h2 className="home-section-heading">Our Best Agents</h2>
      <Separator />

      <label className="form-control w-[320px] max-w-full text-start mb-6">
        <div className="label">
          <span className="label-text text-[#1a1d1f] text-xs font-bold mb-[5px]">SEARCH AGENTS</span>
        </div>
        <input
          type="text"
          placeholder="Search by name or occupation"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input w-full border border-gray-300 focus:border-primaryColor outline-none focus:outline-none rounded-none"
        />
      </label>

      <p className="text-sm text-[#777777] font-yantramanav mb-6">
        {isLoading
          ? "Loading agents..."
          : `Showing ${visibleAgents.length} of ${agents.length} agents`}
      </p>

      {isLoading ? (
        <span className="loading loading-spinner loading-lg text-primaryColor"></span>
      ) : visibleAgents.length === 0 ? (
        <p className="text-[#777777] font-yantramanav py-10">
          No agents match your search. Try a different keyword.
        </p>
      ) : (
      <section className="flex flex-wrap justify-between gap-y-10 w-full">
        {
          visibleAgents.map((agent) => (
            <div className="group" key={agent.id}>
              <div className="relative overflow-hidden">
                <img src={agent.image} alt={agent.name} loading="lazy" />
                <div id="contacts" className="h-12 w-full bg-black/75 flex items-center justify-center gap-6 text-white text-sm absolute -bottom-12 group-hover:bottom-0 transition-all duration-500 ease-in-out">
                  <FaFacebookF onClick={() => window.open(agent.facebook, "_blank", "noopener,noreferrer")} className="cursor-pointer hover:text-primaryColor transition-all duration-300 ease-in-out" />
                  <FaTwitter onClick={() => window.open(agent.twitter, "_blank", "noopener,noreferrer")} className="cursor-pointer hover:text-primaryColor transition-all duration-300 ease-in-out" />
                  <BiLogoGmail onClick={() => window.open(`mailto:${agent.gmail}`)} className="cursor-pointer hover:text-primaryColor transition-all duration-300 ease-in-out" />
                  <FaEarthAmericas onClick={() => window.open(agent.website, "_blank", "noopener,noreferrer")} className="cursor-pointer hover:text-primaryColor transition-all duration-300 ease-in-out" />
                </div>
              </div>
              <div className="text-center h-[100px] flex flex-col justify-center items-center gap-2 border-[1px] border-[#d8d8d8] shadow-md">
                <h3
                  className="text-[#1a1d1f] cursor-pointer text-lg font-bold hover:text-primaryColor transition-all duration-300"
                >{agent.name}</h3>
                <p
                  className="text-primaryColor text-sm font-yantramanav font-normal"
                >{agent.occupation}</p>
              </div>
            </div>
          ))
        }
      </section>
      )}
    </div>
  );
};

export default BestAgents;
