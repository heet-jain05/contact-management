export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-gray-900 text-white px-3 py-1 rounded hover:bg-gray-800 text-sm transition"
    >
      {children}
    </button>
  );
}