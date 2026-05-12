export default function Topbar({ title }) {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h2 className="text-base font-semibold text-gray-800">{title}</h2>
      <div className="flex items-center gap-3">
        {/* TODO: notifications bell */}
        <div className="w-8 h-8 rounded-full bg-acm-light flex items-center justify-center text-acm-blue text-sm font-bold">
          S
        </div>
      </div>
    </header>
  )
}
