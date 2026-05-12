import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import PlaceholderTable from '../components/ui/PlaceholderTable'

export default function MeetingMinutes() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Meeting Minutes</h2>
          <p className="text-sm text-gray-500">All general assemblies, officer meetings, and committee sessions</p>
        </div>
        <Button>+ New Minutes</Button>
      </div>

      {/* TODO: search + filter bar */}
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search minutes..."
          className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-acm-blue"
        />
        <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-acm-blue">
          <option>All Types</option>
          <option>General Assembly</option>
          <option>Officer Meeting</option>
          <option>Committee Session</option>
        </select>
      </div>

      <Card>
        <PlaceholderTable columns={['Date', 'Title', 'Type', 'Attendees', 'Actions']} />
      </Card>
    </div>
  )
}
