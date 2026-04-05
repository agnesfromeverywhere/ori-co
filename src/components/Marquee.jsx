import './Marquee.css'

const items = [
  'Brand Strategy', 'AI Content', 'Fractional CMO',
  'AEO Visibility', 'Social Media', 'Go-To-Market',
  'Website Design', 'Performance Ads',
]

export default function Marquee() {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item}
            <span className="marquee-sep">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
