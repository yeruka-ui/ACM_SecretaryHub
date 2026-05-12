import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const columns = ['To Do', 'In Progress', 'Done']

export default function TaskBoard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Task Board</h2>
          <p className="text-sm text-gray-500">Action items extracted from minutes, assigned to officers</p>
        </div>
        <Button>+ Add Task</Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {columns.map((col) => (
          <div key={col} className="bg-gray-100 rounded-xl p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">{col}</h3>
            <div className="space-y-2">
              {/* TODO: render real task cards here */}
              {Array.from({ length: 2 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-3 shadow-sm border border-gray-200">
                  <div className="h-3 bg-gray-200 rounded animate-pulse w-4/5 mb-2" />
                  <div className="h-2 bg-gray-100 rounded animate-pulse w-1/2" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
