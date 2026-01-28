// Filter.js
import React, { useState } from "react";

const Filter = ({ onFilter }) => {
  const [title, setTitle] = useState("");
  const [rate, setRate] = useState(0);

  const handleFilter = () => {
    onFilter({ title, rate });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Search by title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating"
        value={rate}
        onChange={(e) => setRate(Number(e.target.value))}
        min="0"
        max="5"
      />
      <button onClick={handleFilter}>Filter</button>
    </div>
  );
};

export default Filter;
