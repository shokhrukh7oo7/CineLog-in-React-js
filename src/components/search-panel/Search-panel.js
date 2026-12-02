import React, { useContext, useState } from "react";
import "./Search-panel.scss";
import { Context } from "../../context";

const SearchPanel = () => {
  const [term, setTerm] = useState("");
  const { _, dispatch } = useContext(Context);

  const updateTermHandler = (e) => {
    const term = e.target.value.toLowerCase();
    setTerm(term);
    dispatch({ type: "ON_TERM", payload: term });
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
