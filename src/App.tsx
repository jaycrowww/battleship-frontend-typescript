import * as React from "react";
import { useState } from "react";

export default function Game() {
  const [history, setHistory] = useState<{squares: any[]; location: string | null}[]>([{squares: Array(9).fill(null), location: null}]);
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [isAscending, setIsAscending] = useState<boolean>(true);

  // this const lets the game know what move we are currently viewin
  const [currentMove, setCurrentMove] = useState(0);
  // currentMove is an index of history, this assigns currentSquares to a move in history
  const currentSquares = history[currentMove].squares;


  function handlePlay(nextSquares, coord: string) {

    // spread operator '...history'
    // Here, [...history, nextSquares] creates a new array that contains all the items in history, followed by nextSquares.
    //  (You can read the ...history spread syntax as “enumerate all the items in history”.)
    // setHistory([...history, nextSquares]);
    // setXIsNext(!xIsNext);

    // By slicing history, we ensure that new gameplay is created when jumpTo move occurs and changes the history
    const nextHistory = [...history.slice(0, currentMove + 1), {squares: nextSquares, location: coord}];
    setHistory(nextHistory);

    setCurrentMove(nextHistory.length - 1);
    setXIsNext(!xIsNext);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    setXIsNext(nextMove % 2 === 0);

  }

  const moves = history.map((step, move) => {
    let description;
    if (move > 0) {
      description = `Go to move #${move}, location: ${step.location}`;
    } else {
      description = 'Go to game start';
    }

    if (move == history.length - 1) {
      return (
        <li key={move}>
          <p>You are at move #{move} {step.location}</p>
        </li>
      );

    } else {
      return (
        <li key={move}>
          <button onClick={() => jumpTo(move)}>{description}</button>
        </li>
      );

    }

  });

  // Important to use [...moves].reverse(). It takes a copy of moves.
  // if its moves.reverse(), reverse modifies the object in place. So I was having the side effect that my sorting was working
  // prior to me updating <ol>{moves}</ol> to <ol>sortedMoves</ol>
  const sortedMoves = isAscending ? moves : [...moves].reverse();

  function inverseOrder() {
    setIsAscending(!isAscending);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <button onClick={() => inverseOrder()}>Sort {isAscending ? 'Descending' : 'Ascending'}</button>
        <ol>{sortedMoves}</ol>
      </div>
    </div>
  )

}

export function Board({ xIsNext, squares, onPlay }) {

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

    const coord:string  = calculateCoords(index);
    onPlay(nextSquares, coord);

  }

  function calculateCoords(i : number): string {
    const row = Math.floor(i / 3);
    const col = i % 3;
    return `(${col}, ${row})`; // Conventionally (col, row)
  }

  const winner = calculateWinner(squares);
  let status: string;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }

  const rows = [0, 1, 2];
  const cols = [0, 1, 2];

  return (
    <>
      <div className="status">{status}</div>
      {rows.map((row) => (
        <div key={row} className="board-row">
          {cols.map((col) => {
            const index = row * 3 + col;
            return (
              <Square
                key={index}
                value={squares[index]}
                onSquareClick={() => handleClick(index)}
              />
            );
          })}
        </div>
      ))}
    </>
  );



  // Example of html elements that the map functions are generating if written without a loop.
  //  <div className="board-row">
  //     <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
  //     <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
  //     <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
  //   </div>
  //   <div className="board-row">
  //     <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
  //     <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
  //     <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
  //   </div>
  //   <div className="board-row">
  //     <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
  //     <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
  //     <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
  //   </div>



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


function Square({ value, onSquareClick }) {

  return <button
    className="square"
    onClick={onSquareClick}
  >
    {value}
  </button>;
}