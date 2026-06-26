import ContactItem from "./ContactItem";

export default function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return (
      <p className="text-gray-400 text-center mt-6">
        No contacts found
      </p>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}