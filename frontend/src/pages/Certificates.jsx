import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import PlaceholderTable from '../components/ui/PlaceholderTable'

export default function Certificates() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Certificates</h2>
          <p className="text-sm text-gray-500">Generate and manage participation, appreciation, and completion certificates</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Bulk Generate</Button>
          <Button>+ New Certificate</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {['Participation', 'Appreciation', 'Completion'].map((type) => (
          <Card key={type}>
            <div className="aspect-[1.41/1] bg-acm-light rounded-lg flex items-center justify-center mb-3">
              <p className="text-acm-blue font-semibold text-sm">{type} Template</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary">Preview</Button>
              <Button>Use Template</Button>
            </div>
          </Card>
        ))}
      </div>

      <Card title="Generated Certificates">
        <PlaceholderTable columns={['Recipient', 'Type', 'Event', 'Date Generated', 'Actions']} />
      </Card>
    </div>
  )
}
