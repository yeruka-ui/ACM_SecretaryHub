import Card from '../components/ui/Card'

const statCards = [
  { label: 'Total Members',      value: '—' },
  { label: 'Meetings This Term', value: '—' },
  { label: 'Upcoming Events',    value: '—' },
  { label: 'Open Action Items',  value: '—' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value }) => (
          <Card key={label}>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
            <p className="text-3xl font-bold text-acm-dark mt-1">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Meeting Minutes">
          <p className="text-sm text-gray-400 italic">No minutes recorded yet.</p>
        </Card>
        <Card title="Upcoming Events">
          <p className="text-sm text-gray-400 italic">No upcoming events.</p>
        </Card>
        <Card title="Open Action Items">
          <p className="text-sm text-gray-400 italic">No open tasks.</p>
        </Card>
        <Card title="Recent Correspondence">
          <p className="text-sm text-gray-400 italic">No correspondence logged.</p>
        </Card>
      </div>
    </div>
  )
}
