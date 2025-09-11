import * as React from "react";
import { useState } from "react";

export default function Board() {

  // shared state of the Squares

  // This line did not work below because of how I was trying to type my code.
  // const {squares, setSquares} = useState(Array<string | null>(9).fill(null));

  // This kind of typing works, it follows useState
  const [squares, setSquares] = useState<Array<string | null>>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);

  // This method creates a copy of the squares array - with slice().
  // Then update the square value to 'X'. This would be the index of the specific square.
  // And call the Board setter for squares to update the squares value to the new copy.
  // Calling setSquares lets React know the state of the component has changed.
  function handleClick(index: number) {

    // check if square is already taken
    if (squares[index] || calculateWinner(squares)) {
      return;
    }

    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[index] = "X";
    } else {
      nextSquares[index] = "O";
    }
    setSquares(nextSquares)
    setXIsNext(!xIsNext);
  }

  const winner = calculateWinner(squares);
  let status : string;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      <div className = "status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );

  // This function provided by the react tic tac toe - checks if any of the winning combinations are present.
    function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];
    for (const element of lines) {
      const [a, b, c] = element;
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  }
}


function Square({value, onSquareClick}) {

  return <button 
    className="square"
    onClick={onSquareClick} 
  >
    {value}
    </button>;
}