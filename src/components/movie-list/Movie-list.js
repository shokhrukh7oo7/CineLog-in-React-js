import "./Movie-list.scss";
import MovieListItem from "../movie-list-item/Movie-list-item";
import { useContext } from "react";
import { Context } from "../../context";
import { filterHandler, searchHandler } from "../../utilities/data";

const MovieList = ({ onDelete, onToggleProp }) => {
  const { state, dispatch } = useContext(Context);
  const data = filterHandler(searchHandler(state.data, state.term), state.filter);

  return (
    <ul className="movie-list">
      {/* 1. Вариант для начинающим передаем свойства через item */}
      {data.map((item) => {
        return (
          <MovieListItem
            name={item.name}
            viewers={item.viewers}
            key={item.id}
            favourite={item.favourite}
            like={item.like}
            onDelete={() => onDelete(item.id)}
            onToggleProp={(e) => onToggleProp(item.id, e.currentTarget.getAttribute("data-toggle"))}
          />
        );
      })}

      {/* 2. Вариант (это профиссиональный подход) Деструктурируем id, через свойства передаем через spread operator или напрямую */}
      {/* {data.map((item) => {
        const { id, ...otherProps } = item;
        return <MovieListItem key={id} {...otherProps} />;
      })} */}
    </ul>
  );
};

export default MovieList;
