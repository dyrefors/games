import type { HighScoreEntry } from '../utils/highScores'

interface HighScoreListProps {
  scores: HighScoreEntry[]
  highlightRank?: number // 1-indexed rank to highlight in gold
}

export function HighScoreList({ scores, highlightRank }: HighScoreListProps) {
  if (scores.length === 0) {
    return <p className="hs-empty">No scores yet — be the first!</p>
  }

  const medal = (i: number) => {
    if (i === 0) return '🥇'
    if (i === 1) return '🥈'
    if (i === 2) return '🥉'
    return `${i + 1}`
  }

  return (
    <table className="hs-table" data-testid="hs-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Score</th>
          <th>Lvl</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {scores.map((entry, i) => (
          <tr
            key={i}
            className={`hs-row${highlightRank === i + 1 ? ' hs-row--new' : ''}`}
          >
            <td className="hs-rank">{medal(i)}</td>
            <td className="hs-name">{entry.name}</td>
            <td className="hs-score">{entry.score}</td>
            <td className="hs-level">{entry.level}</td>
            <td className="hs-date">{entry.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
