import React, { useState } from "react";
import "./Search-panel.scss";

const SearchPanel = (props) => {
  const [term, setTerm] = useState("");

  const updateTermHandler = (e) => {
    const term = e.target.value.toLowerCase();
    setTerm(term);
    props.updateTermHandler(term);
  };

  return (
    <div>
      <input
        type="text"
        className="form-control search-input"
        placeholder="Search movies"
        onChange={updateTermHandler}
        value={term}
      />
    </div>
  );
};

export default SearchPanel;
