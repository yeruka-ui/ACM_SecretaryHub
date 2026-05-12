import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import PlaceholderTable from '../components/ui/PlaceholderTable'

export default function Members() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Member Registry</h2>
          <p className="text-sm text-gray-500">Active members, officers, roles, and term periods</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">Import CSV</Button>
          <Button variant="secondary">Export CSV</Button>
          <Button>+ Add Member</Button>
        </div>
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search members..."
          className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-acm-blue"
        />
        <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-acm-blue">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
          <option>Alumni</option>
        </select>
        <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-acm-blue">
          <option>All Roles</option>
          <option>Officer</option>
          <option>Member</option>
        </select>
      </div>

      <Card>
        <PlaceholderTable columns={['Name', 'Student ID', 'Role', 'Status', 'Term', 'Actions']} />
      </Card>
    </div>
  )
}
