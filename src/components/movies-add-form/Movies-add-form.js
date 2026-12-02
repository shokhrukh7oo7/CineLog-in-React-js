import { Context } from "../../context";
import "./Movies-add-form.scss";
import React, { useContext, useState } from "react";

const MoviewAddForm = () => {
  const [state, setState] = useState({ name: "", views: "" });

  const { _, dispatch } = useContext(Context);

  const changeHandlerInput = (e) => {
    setState({ ...state, [e.target.name]: e.target.value });
  };

  const addFormHandler = (e) => {
    e.preventDefault();
    if (state.name === "" || state.views === "") {
      return;
    }
    const data = { name: state.name, viewers: state.views };
    dispatch({ type: "ADD_FORM", payload: data });
    setState({ name: "", views: "" });
  };

  return (
    <div className="movies-add-form">
      <h3>Add new movies</h3>
      <form className="add-form d-flex gap-2" onSubmit={addFormHandler}>
        <input
          type="text"
          className="form-control new-post-label"
          placeholder="Which movie?"
          name="name"
          onChange={changeHandlerInput}
          value={state.name}
        />
        <input
          type="number"
          className="form-control new-post-label"
          placeholder="How many times has it viewed?"
          name="views"
          onChange={changeHandlerInput}
          value={state.views}
        />
        <button type="submit" className="btn btn-dark">
          Add
        </button>
      </form>
    </div>
  );
};

export default MoviewAddForm;
