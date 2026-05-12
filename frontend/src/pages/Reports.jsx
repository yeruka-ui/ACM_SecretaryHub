import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const reportTypes = [
  {
    title: 'Semester Activity Report',
    description: 'Summary of all events, meetings, and member activity for the semester.',
  },
  {
    title: 'Annual Activity Report',
    description: 'Full-year overview for chapter records and ACM submission.',
  },
  {
    title: 'Attendance Summary',
    description: 'Per-member attendance across all logged events.',
  },
  {
    title: 'Officer Contribution Overview',
    description: 'Task completion, attendance, and correspondence per officer.',
  },
]

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Reports & Summaries</h2>
        <p className="text-sm text-gray-500">Generate official chapter reports</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {reportTypes.map(({ title, description }) => (
          <Card key={title} title={title} action={<Button variant="secondary">Generate</Button>}>
            <p className="text-sm text-gray-500">{description}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
