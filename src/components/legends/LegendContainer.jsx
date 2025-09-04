import { useState } from "react";
import { data } from "../../../data";
import LegendCard from "./LegendCard";

const LegendContainer = () => {
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setSearch(e.target.value);
  };

  const filterData = data.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div>
      {/* Search input */}
      <input
        className="form-control w-50 mx-auto my-2"
        type="search"
        placeholder="Search"
        onChange={handleChange}
      />

      {/* Card container */}
      <div className="container p-3 my-3 card-container">
        <div className="row justify-content-center g-3">
          {filterData.map((legend) => (
            <LegendCard key={legend.id} legend={legend} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LegendContainer;
