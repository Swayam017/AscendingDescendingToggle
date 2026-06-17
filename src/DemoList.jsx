import React, { useMemo } from "react";

const DemoList = (props) => {

  const sortedItems = useMemo(() => {

    console.log("Sorting...");

    return [...props.items].sort((a, b) => {
      return props.isDescending
        ? b - a
        : a - b;
    });

  }, [props.items, props.isDescending]);

  return (
    <ul>
      {sortedItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
};

export default React.memo(DemoList);