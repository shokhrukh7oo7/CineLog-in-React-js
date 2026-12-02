import React, { useContext, useState, useEffect } from "react";
import "./App.scss";
import AppInfo from "../app-info/App-info";
import SearchPanel from "../search-panel/Search-panel";
import AppFilter from "../app-filter/App-filter";
import MovieList from "../movie-list/Movie-list";
import MoviewAddForm from "../movies-add-form/Movies-add-form";
import { Context } from "../../context";

const arr = [
  { name: "Empire of Osman", viewers: 988, id: 1, favourite: false, like: false },
  { name: "Ertugrul", viewers: 725, id: 2, favourite: false, like: false },
  { name: "Omar ibn Hattab", viewers: 1000, id: 3, favourite: false, like: false },
];

const App = () => {
  const [data, setData] = useState(arr);
  // Работа с API пример
  // const [data, setData] = useState([]);
  const [term, setTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(false);

  const { state, dispatch } = useContext(Context);

  const updateTermHandler = (term) => {
    setTerm(term);
  };

  const updateFilterHandler = (filter) => {
    setFilter(filter);
  };

  // Работа с API пример
  useEffect(() => {
    setIsLoading(true);
    fetch("https://jsonplaceholder.typicode.com/todos?_start=0&_limit=5")
      .then((response) => response.json())
      .then((json) => {
        const newArr = json.map((item) => ({
          name: item.title,
          id: item.id,
          viewers: item.id * 10,
          favourite: false,
          like: false,
        }));
        setData(newArr);
        dispatch({ type: "GET_DATA", payload: newArr });
      })
      .catch((err) => console.log(err))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="app font-monospace">
      <div className="content">
        <AppInfo />
        <div className="search-panel">
          <SearchPanel updateTermHandler={updateTermHandler} />
          <AppFilter filter={filter} updateFilterHandler={updateFilterHandler} />
        </div>
        {isLoading && "Loading..."}
        <MovieList />
        <MoviewAddForm />
      </div>
    </div>
  );
};

export default App;
