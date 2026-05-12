import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import PlaceholderTable from '../components/ui/PlaceholderTable'

export default function Events() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Event Tracker</h2>
          <p className="text-sm text-gray-500">Seminars, workshops, socials, and competitions</p>
        </div>
        <Button>+ Log Event</Button>
      </div>

      {/* TODO: replace with a real calendar component (e.g. react-big-calendar) */}
      <Card title="Calendar View">
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400 text-sm">
          Calendar placeholder — wire up react-big-calendar here
        </div>
      </Card>

      <Card title="All Events">
        <PlaceholderTable columns={['Event Name', 'Type', 'Date', 'Linked Minutes', 'Certificates', 'Actions']} />
      </Card>
    </div>
  )
}
