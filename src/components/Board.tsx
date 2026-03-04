import type { Cell } from '../game/types'
import './Board.css'

export interface BoardProps {
  board: Cell[][]
  currentPlayer: 1 | 2
  winner: 0 | 1 | 2
  winLine?: Array<{ x: number; y: number }>
  onCellClick: (x: number, y: number) => void
}

function inWinLine(winLine: Array<{ x: number; y: number }> | undefined, x: number, y: number) {
  if (!winLine) return false
  return winLine.some((p) => p.x === x && p.y === y)
}

export default function Board({ board, currentPlayer, winner, winLine, onCellClick }: BoardProps) {
  return (
    <div className="board" role="grid" aria-label="Gomoku board">
      {board.map((row, y) => (
        <div className="board-row" role="row" key={y}>
          {row.map((cell, x) => {
            const disabled = winner !== 0 || cell !== 0
            const highlight = inWinLine(winLine, x, y)
            const stoneClass = cell === 1 ? 'stone black' : cell === 2 ? 'stone white' : ''

            return (
              <button
                key={`${x}-${y}`}
                className={`cell ${highlight ? 'highlight' : ''}`}
                type="button"
                onClick={() => onCellClick(x, y)}
                disabled={disabled}
                aria-label={`cell ${x + 1},${y + 1} ${cell === 0 ? 'empty' : cell === 1 ? 'black' : 'white'}`}
                title={winner === 0 ? `当前：${currentPlayer === 1 ? '黑' : '白'}` : '游戏结束'}
              >
                {cell !== 0 && <span className={stoneClass} />}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
