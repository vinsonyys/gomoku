import type { Cell, Player, WinResult } from './types'

export const BOARD_SIZE = 15

export function createEmptyBoard(size = BOARD_SIZE): Cell[][] {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => 0 as Cell))
}

export function isInside(board: Cell[][], x: number, y: number): boolean {
  return y >= 0 && y < board.length && x >= 0 && x < board[0]!.length
}

export function getCell(board: Cell[][], x: number, y: number): Cell {
  if (!isInside(board, x, y)) return 0
  return board[y]![x]!
}

export function checkWin(board: Cell[][], lastX: number, lastY: number): WinResult | null {
  const last = getCell(board, lastX, lastY)
  if (last === 0) return null
  const player = last as Player

  const dirs: Array<{ dx: number; dy: number }> = [
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: 1, dy: 1 },
    { dx: 1, dy: -1 },
  ]

  for (const { dx, dy } of dirs) {
    const line: Array<{ x: number; y: number }> = [{ x: lastX, y: lastY }]

    // backward
    for (let step = 1; step < 5; step++) {
      const x = lastX - dx * step
      const y = lastY - dy * step
      if (getCell(board, x, y) !== player) break
      line.unshift({ x, y })
    }

    // forward
    for (let step = 1; step < 5; step++) {
      const x = lastX + dx * step
      const y = lastY + dy * step
      if (getCell(board, x, y) !== player) break
      line.push({ x, y })
    }

    if (line.length >= 5) {
      // standard gomoku: 5 or more in a row wins
      return { winner: player, line: line.slice(0, 5) }
    }
  }

  return null
}

export function isBoardFull(board: Cell[][]): boolean {
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[0]!.length; x++) {
      if (board[y]![x] === 0) return false
    }
  }
  return true
}
