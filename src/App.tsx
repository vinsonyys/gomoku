import { useMemo, useState } from 'react'
import type { Cell, Player, WinResult } from './game/types'
import { BOARD_SIZE, checkWin, createEmptyBoard, isBoardFull } from './game/rules'
import Board from './components/Board'
import './App.css'

type Status =
  | { kind: 'playing'; current: Player }
  | { kind: 'win'; result: WinResult }
  | { kind: 'draw' }

function cloneBoard(board: Cell[][]): Cell[][] {
  return board.map((row) => row.slice() as Cell[])
}

export default function App() {
  const [board, setBoard] = useState<Cell[][]>(() => createEmptyBoard(BOARD_SIZE))
  const [status, setStatus] = useState<Status>({ kind: 'playing', current: 1 })
  const [moves, setMoves] = useState<Array<{ x: number; y: number; player: Player }>>([])

  const winner: 0 | 1 | 2 = status.kind === 'win' ? status.result.winner : 0
  const winLine = status.kind === 'win' ? status.result.line : undefined
  const currentPlayer = status.kind === 'playing' ? status.current : 1

  const title = useMemo(() => {
    if (status.kind === 'playing') return `当前回合：${status.current === 1 ? '黑棋' : '白棋'}`
    if (status.kind === 'win') return `胜利：${status.result.winner === 1 ? '黑棋' : '白棋'}`
    return '平局'
  }, [status])

  function reset() {
    setBoard(createEmptyBoard(BOARD_SIZE))
    setStatus({ kind: 'playing', current: 1 })
    setMoves([])
  }

  function undo() {
    if (status.kind !== 'playing') return
    if (moves.length === 0) return

    const last = moves[moves.length - 1]!
    const nextBoard = cloneBoard(board)
    nextBoard[last.y]![last.x] = 0

    setBoard(nextBoard)
    setMoves(moves.slice(0, -1))
    setStatus({ kind: 'playing', current: last.player })
  }

  function onCellClick(x: number, y: number) {
    if (status.kind !== 'playing') return
    if (board[y]![x] !== 0) return

    const nextBoard = cloneBoard(board)
    nextBoard[y]![x] = status.current

    const win = checkWin(nextBoard, x, y)
    setBoard(nextBoard)
    setMoves((prev) => [...prev, { x, y, player: status.current }])

    if (win) {
      setStatus({ kind: 'win', result: win })
      return
    }

    if (isBoardFull(nextBoard)) {
      setStatus({ kind: 'draw' })
      return
    }

    setStatus({ kind: 'playing', current: status.current === 1 ? 2 : 1 })
  }

  return (
    <div className="app">
      <header className="header">
        <h1>标准五子棋（纯前端）</h1>
        <div className="status">{title}</div>
        <div className="actions">
          <button type="button" onClick={reset}>
            重新开始
          </button>
          <button type="button" onClick={undo} disabled={status.kind !== 'playing' || moves.length === 0}>
            悔棋
          </button>
        </div>
      </header>

      <main className="main">
        <Board
          board={board}
          currentPlayer={currentPlayer}
          winner={winner}
          winLine={winLine}
          onCellClick={onCellClick}
        />

        <aside className="panel">
          <div className="panel-title">对局信息</div>
          <div className="panel-row">棋盘：{BOARD_SIZE}×{BOARD_SIZE}</div>
          <div className="panel-row">步数：{moves.length}</div>
          <div className="panel-row">规则：连成 5 子即胜（允许长连）</div>
          {status.kind === 'win' && <div className="panel-win">已结束：胜者 {status.result.winner === 1 ? '黑棋' : '白棋'}</div>}
          {status.kind === 'draw' && <div className="panel-win">已结束：平局</div>}
        </aside>
      </main>

      <footer className="footer">
        <div>操作：点击落子；“悔棋”撤回一步；“重新开始”重置。</div>
      </footer>
    </div>
  )
}
