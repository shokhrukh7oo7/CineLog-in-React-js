import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.scss";
import AppInfo from "../app-info/App-info";
import SearchPanel from "../search-panel/Search-panel";
import AppFilter from "../app-filter/App-filter";
import MovieList from "../movie-list/Movie-list";
import MoviewAddForm from "../movies-add-form/Movies-add-form";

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
  // const [isLoading, setIsLoading] = useState(false);

  const onDelete = (id) => {
    const newArr = data.filter((c) => c.id !== id);
    setData(newArr);
  };

  const addForm = (item) => {
    const newItem = { name: item.name, viewers: item.viewers, id: uuidv4(), favourite: false, like: false };
    const newArr = [...data, newItem];
    setData(newArr);
  };

  const onToggleProp = (id, prop) => {
    const newArr = data.map((item) => {
      if (item.id === id) {
        return { ...item, [prop]: !item[prop] };
      }
      return item;
    });
    setData(newArr);
  };

  const searchHandler = (arr, term) => {
    if (term === 0) {
      return arr;
    }
    return arr.filter((item) => item.name.toLowerCase().indexOf(term) > -1);
  };

  const filterHandler = (arr, filter) => {
    switch (filter) {
      case "popular":
        return arr.filter((c) => c.like);
      case "mostViewers":
        return arr.filter((c) => c.viewers > 800);
      default:
        return arr;
    }
  };

  const updateTermHandler = (term) => {
    setTerm(term);
  };

  const updateFilterHandler = (filter) => {
    setFilter(filter);
  };

  // Работа с API пример
  // useEffect(() => {
  //  setIsLoading(true)
  //   fetch("https://jsonplaceholder.typicode.com/todos?_start=0&_limit=5")
  //     .then((response) => response.json())
  //     .then((json) => {
  //       const newArr = json.map((item) => ({
  //         name: item.title,
  //         id: item.id,
  //         viewers: item.id * 10,
  //         favourite: false,
  //         like: false,
  //       }));
  //       setData(newArr)
  //     })
  //     .catch((err) => console.log(err))
  //    .finally(() => setIsLoading(false))
  // }, []);

  return (
    <div className="app font-monospace">
      <div className="content">
        <AppInfo allMoviesCount={data.length} favouriteMovieCount={data.filter((c) => c.favourite).length} />
        <div className="search-panel">
          <SearchPanel updateTermHandler={updateTermHandler} />
          <AppFilter filter={filter} updateFilterHandler={updateFilterHandler} />
        </div>
        {/* {isLoading && "Loading..."} */}
        <MovieList
          onToggleProp={onToggleProp}
          data={filterHandler(searchHandler(data, term), filter)}
          onDelete={onDelete}
        />
        <MoviewAddForm addForm={addForm} />
      </div>
    </div>
  );
};

export default App;
