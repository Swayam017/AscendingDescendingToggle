import React, { useState, useMemo } from "react";
import DemoList from "./DemoList";
import "./App.css";

function App() {
  const [listTitle, setListTitle] = useState("My List");
  const [isDescending, setIsDescending] = useState(false);

  const items = useMemo(() => [5, 3, 1, 10, 9], []);

  const changeTitleHandler = () => {
    setListTitle("New List");
  };

  const toggleOrderHandler = () => {
    setIsDescending((prev) => !prev);
  };

  return (
    <div className="app-container">
      <h2 className="title">{listTitle}</h2>

      <div className="btn-container">
        <button
          className="btn title-btn"
          onClick={changeTitleHandler}
        >
          Change List Title
        </button>

        <button
          className={`btn toggle-btn ${
            isDescending ? "asc" : "desc"
          }`}
          onClick={toggleOrderHandler}
        >
          {isDescending
            ? "↑ Change to Ascending Order"
            : "↓ Change to Descending Order"}
        </button>
      </div>

      <DemoList
        items={items}
        isDescending={isDescending}
      />
    </div>
  );
}

export default App;