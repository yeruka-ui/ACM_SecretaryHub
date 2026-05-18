export default function Card({ title, children, action }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      {(title || action) && (
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          {title && <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="px-5 py-4">{children}</div>
    </div>
  )
}
