import * as React from "react";

export default function Board() {
  return (
    <>
      <div className="board-row">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="board-row">
        <Square />
        <Square />
        <Square />
      </div>
      <div className="board-row">
        <Square />
        <Square />
        <Square />
      </div>
    </>
  );
}


function Square() {

  // const of the Square class
  // For typescript using useState I need to define the type for useState
  const [value, setValue] = React.useState<string | null> (null);

  function handleClick(){
    setValue('X');
  }

  return <button 
    className="square"
    onClick={handleClick} 
  >
    {value}
    </button>;
}