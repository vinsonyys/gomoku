export type Player = 1 | 2

export type Cell = 0 | Player

export interface Move {
  x: number
  y: number
  player: Player
}

export interface WinResult {
  winner: Player
  line: Array<{ x: number; y: number }>
}
