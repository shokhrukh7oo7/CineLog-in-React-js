import { useContext } from "react";
import "./App-info.scss";
import { Context } from "../../context";

export const AppInfo = ({ allMoviesCount, favouriteMovieCount }) => {
  const { state } = useContext(Context);

  return (
    <div className="app-info">
      <p className="fs-3 text-uppercase">Total number of movies {state.data.length} </p>
      <p className="fs-4 text-uppercase">Favourite movies {state.data.filter((c) => c.favourite).length}</p>
    </div>
  );
};

export default AppInfo;
