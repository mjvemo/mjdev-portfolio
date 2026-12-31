import { useState } from "react";
import type { Keycap } from "../types.ts";

const squares = Array.from({ length: 64 }, (_, index) => index);

function isEven(number: number) {
  return number % 2 === 0;
}
const keyCaps: Keycap[] = [
  { id: 1, label: "CSS", position: 3, color: "#7895B7" },
  { id: 2, label: "GIT", position: 5, color: "#B68A72" },
  { id: 3, label: "HTML", position: 10, color: "#BD795B" },
  { id: 4, label: "JS", position: 12, color: "#D6C477" },
  { id: 5, label: "TS", position: 50, color: "#769ABF" },
  { id: 6, label: "MJ", position: 52, color: "#DEDBD0" },
  { id: 7, label: "REACT", position: 59, color: "#8EBBBD" },
  { id: 8, label: "TW", position: 61, color: "#83B4B4" },
];

export function Chessboard() {
  const [pieces, setPieces] = useState(keyCaps);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  function handleSelectPiece(id: number) {
    setSelectedId(selectedId !== id ? id : null);
  }

  function handleMovePiece(position: number) {
    if (selectedId === null) {
      return;
    }
    const foundOccupiedKeycap = pieces.find(
      (keycap) => keycap.position === position
    );

    if (foundOccupiedKeycap) {
      return;
    }

    const updatedPieces = pieces.map((keycap) => {
      if (keycap.id === selectedId) {
        return { ...keycap, position: position };
      }
      return keycap;
    });
    setPieces(updatedPieces);
    setSelectedId(null);
  }

  function handleResetBoard() {
    setPieces(keyCaps);
    setSelectedId(null);
  }

  return (
    <div className="grid grid-cols-8 justify-center w-full max-w-md">
      {squares.map(function (square) {
        const foundKeycap = pieces.find((keycap) => square === keycap.position);
        const row = Math.floor(square / 8);
        const column = square % 8;

        const isLightSquare = isEven(row + column);
        return (
          <button
            type="button"
            key={square}
            className={`aspect-square flex items-center justify-center ${
              isLightSquare ? "bg-olive" : "bg-bg"
            } focus-visible:outline-2
focus-visible:outline-white
focus-visible:-outline-offset-2 cursor-pointer hover:brightness-110`}
            aria-label={`Square ${square + 1}: ${
              foundKeycap ? foundKeycap.label : "Empty"
            }`}
            aria-pressed={
              foundKeycap ? selectedId === foundKeycap.id : undefined
            }
            onClick={() =>
              foundKeycap
                ? handleSelectPiece(foundKeycap.id)
                : handleMovePiece(square)
            }
          >
            {foundKeycap && (
              <span
                className={`flex items-center justify-center w-[95%] sm:w-[85%] aspect-square rounded-md font-heading text-[11px] sm:text-sm text-screen shadow-[0_5px_0_rgba(0,0,0,0.5),inset_0_2px_0_rgba(255,255,255,0.25),inset_0_-3px_0_rgba(0,0,0,0.2)] ${
                  selectedId === foundKeycap.id
                    ? "outline-1 outline-white outline-offset-1"
                    : "outline-none"
                }`}
                style={{ backgroundColor: foundKeycap.color }}
              >
                {foundKeycap.label}
              </span>
            )}
          </button>
        );
      })}
      <button
        type="button"
        className="col-span-8 mt-4 font-heading bg-highlight text-screen text-lg px-10 py-3 rounded-sm inline-block outline-highlight outline-offset-4 focus-visible:ring-2 focus-visible:ring-screen cursor-pointer hover:brightness-90 transition-colors"
        onClick={handleResetBoard}
      >
        {" "}
        RESET BOARD
      </button>
    </div>
  );
}
