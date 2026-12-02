import { useContext } from "react";
import "./App-filter.scss";
import { Context } from "../../context";

const AppFilter = () => {
  const { state, dispatch } = useContext(Context);

  return (
    <div className="btn-group">
      {btnsArr.map((btn) => (
        <button
          key={btn.name}
          className={`btn ${state.filter === btn.name ? "btn-dark" : "btn-outline-dark"}`}
          type="button"
          onClick={() => dispatch({ type: "ON_FILTER", payload: btn.name })}
        >
          {btn.label}
        </button>
      ))}
    </div>
  );
};

const btnsArr = [
  { name: "all", label: "All movies" },
  { name: "popular", label: "Famous movies" },
  { name: "mostViewers", label: "Most watched movies" },
];

export default AppFilter;
