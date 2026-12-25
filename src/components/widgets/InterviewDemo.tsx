import { useEffect, useState } from 'react'

const modes = [
  {
    name: 'Project',
    source: 'README.md',
    lines: ['Chunk the text and embed each chunk locally', 'Store embeddings in SQLite as JSON blobs', 'Pull the most relevant chunks back out'],
    picked: 1,
    question: 'You kept embeddings in SQLite. When would you move to a vector database, and why?',
  },
  {
    name: 'Technical',
    source: 'resume.pdf · Skills',
    lines: ['TypeScript, Python', 'Node.js, Express', 'SQL, SQLite'],
    picked: 1,
    question: 'How would you stop one client from overwhelming an Express API?',
  },
  {
    name: 'Behavioral',
    source: 'resume.pdf · Experience',
    lines: ['Built a feature from idea to launch', 'Worked across a team of engineers', 'Debugged failures under a deadline'],
    picked: 2,
    question: 'Tell me about a time something broke close to a deadline. What did you do first?',
  },
]

const MODE_MS = 6000

/** Shows a line from the candidate's own material turning into an interview question. */
export function InterviewDemo({ playing, onTakeOver }: { playing: boolean; onTakeOver: () => void }) {
  const [index, setIndex] = useState(0)
  const mode = modes[index]

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % modes.length), MODE_MS)
    return () => clearInterval(timer)
  }, [playing])

  return (
    <div className="demo interview-demo">
      <div className="demo-bar" role="group" aria-label="Interview mode">
        {modes.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              onTakeOver()
              setIndex(i)
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="interview-body" key={mode.name}>
        <div className="interview-source">
          <p>{mode.source}</p>
          <ul>
            {mode.lines.map((line, i) => (
              <li key={line} className={i === mode.picked ? 'is-picked' : undefined}>
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="interview-question">
          <p>Interviewer</p>
          <blockquote>
            {mode.question.split(' ').map((word, i) => (
              <span key={i} style={{ animationDelay: `${900 + i * 70}ms` }}>
                {word}{' '}
              </span>
            ))}
          </blockquote>
        </div>
      </div>
      <p className="demo-caption">Example material and questions, written for this demo.</p>
    </div>
  )
}
