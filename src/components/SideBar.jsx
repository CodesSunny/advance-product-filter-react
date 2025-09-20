import React from "react";

const SideBar = ({ filters, handleCategoryChange, handlePriceChange }) => {
  const priceRanges = [
    { id: "all", label: "All" },
    { id: "range1", label: "$50 - $100" },
    { id: "range2", label: "$100 - $150" },
    { id: "range3", label: "$150 - $200" },
    { id: "range4", label: "Over $200" },
  ];

  const categories = ["All", "electronics", "fashion", "home"];

  return (
    <div className="w-1/4 p-4">
      <div>
        <h4 className="text-gray-200 text-2xl mb-4">Price-range</h4>
        {priceRanges.map((range) => (
          <div key={range.id} className="mb-2">
            <input
              type="radio"
              name="price"
              id={range.id}
              className="appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-900 rounded-full"
              checked={
                range.label === "All"
                  ? filters.priceRange === "" || filters.priceRange === "All"
                  : filters.priceRange === range.label
              }
              onChange={() =>
                handlePriceChange(range.label === "All" ? "" : range.label)
              }
            />
            <label htmlFor={range.id} className="ml-2">
              {range.label}
            </label>
          </div>
        ))}
      </div>
      <div className="mt-8">
        <h4 className="text-gray-200 text-2xl mb-4">Category</h4>
        {categories.map((cat, idx) => (
          <div key={idx} className="mb-2">
            <input
              type="radio"
              name="category"
              id={`category-${idx}`}
              className="appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-900 rounded-full"
              checked={
                cat === "All"
                  ? filters.category === "" || filters.category === "All"
                  : filters.category === cat
              }
              onChange={() => handleCategoryChange(cat === "All" ? "" : cat)}
            />
            <label htmlFor={`category-${idx}`} className="ml-2">
              {cat}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SideBar;
