import { useState } from "react";
import Checkbox from "./Checkbox";

const FILTER_DATA = {
  Sort: [
    "Relevance (Default)",
    "Delivery Time",
    "Rating",
    "Cost: Low to High",
    "Cost: High to Low",
  ],
  "10 Mins Delivery": ["10 mins delivery available"],
  "Veg / Non-Veg": ["Non Veg", "Pure Veg"],
  Ratings: ["Ratings 4.0+", "Ratings 4.5+"],
  "Delivery Time": ["Under 30 mins", "30–45 mins", "45+ mins"],
  "Cost For Two": ["Less than ₹300", "₹300 – ₹600", "Greater than ₹600"],
};

const FilterPanel = () => {
  const sections = Object.keys(FILTER_DATA);
  const [active, setActive] = useState(sections[0]);
  const [selected, setSelected] = useState({});

  const toggle = (section, value) => {
    setSelected((prev) => {
      const arr = prev[section] || [];
      return {
        ...prev,
        [section]: arr.includes(value)
          ? arr.filter((v) => v !== value)
          : [...arr, value],
      };
    });
  };

  const clearFilters = () => {
    setSelected({});
  };

  const applyFilters = () => {
    console.log("Final Filters Object:", selected);
  };

  return (
    <div className="w-[900px] bg-white rounded-xl shadow-md">
      <div className="px-6 py-4 border-b font-semibold text-lg">
        Filter
      </div>

      <div className="flex h-[420px]">
        <div className="w-1/3 border-r bg-gray-50">
          {sections.map((s) => (
            <div
              key={s}
              onClick={() => setActive(s)}
              className={`px-6 py-4 cursor-pointer text-sm
                ${active === s ? "bg-white text-orange-500 font-medium border-l-4 border-orange-500" : "text-gray-700"}
              `}
            >
              {s}
            </div>
          ))}
        </div>

        <div className="w-2/3 p-6 space-y-4">
          {FILTER_DATA[active].map((item) => (
            <Checkbox
              key={item}
              label={item}
              checked={selected[active]?.includes(item) || false}
              onChange={() => toggle(active, item)}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-6 px-6 py-4 border-t">
        <button
          onClick={clearFilters}
          className="text-orange-500 font-medium"
        >
          Clear Filters
        </button>
        <button
          onClick={applyFilters}
          className="bg-orange-500 text-white px-8 py-2 rounded"
        >
          Apply
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
