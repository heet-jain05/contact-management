export default function Card({ children }) {
  return (
    <div className="bg-white/10 backdrop-blur p-4 rounded-xl border border-gray-700 shadow hover:shadow-lg transition">
      {children}
    </div>
  );
}