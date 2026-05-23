export default function Empty({ icon = '🌱', title, subtitle, action }) {
  return (
    <div className="card text-center py-12">
      <div className="text-4xl mb-3">{icon}</div>
      <div className="font-medium">{title}</div>
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
