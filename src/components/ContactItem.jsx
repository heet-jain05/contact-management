import Button from "./Button";

export default function ContactItem({ contact, onDelete }) {
  const categoryStyle =
    contact.category === "Work"
      ? "bg-gray-100 text-gray-700"
      : "bg-gray-200 text-gray-800";

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition">

      <div className="flex items-center gap-3 mb-3">

        {/* Avatar */}
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-semibold text-gray-700">
          {contact.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3 className="font-medium text-gray-900">
            {contact.name}
          </h3>
          <p className="text-sm text-gray-500">
            {contact.phone}
          </p>
        </div>

      </div>

      <div className="flex justify-between items-center">

        <span className={`text-xs px-2 py-1 rounded ${categoryStyle}`}>
          {contact.category}
        </span>

        <Button onClick={() => onDelete(contact.id)}>
          Delete
        </Button>

      </div>

    </div>
  );
}