import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import PlaceholderTable from '../components/ui/PlaceholderTable'

export default function Correspondence() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Correspondence Log</h2>
          <p className="text-sm text-gray-500">Official communications sent or received by the chapter</p>
        </div>
        <Button>+ Log Correspondence</Button>
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search correspondence..."
          className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-acm-blue"
        />
        <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-acm-blue">
          <option>All Types</option>
          <option>Internal</option>
          <option>External</option>
          <option>Academic Partner</option>
          <option>National ACM</option>
        </select>
      </div>

      <Card>
        <PlaceholderTable columns={['Date', 'Subject', 'Type', 'Direction', 'From / To', 'Actions']} />
      </Card>
    </div>
  )
}
