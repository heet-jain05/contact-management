import { useState } from "react";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  const addContactHandler = (contact) => {
    setContacts((prev) => [
      ...prev,
      { ...contact, id: Math.random() },
    ]);
  };

  const deleteContactHandler = (id) => {
    setContacts((prev) =>
      prev.filter((c) => c.id !== id)
    );
  };

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        <Header />

        {/* Top Controls */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
          <ContactForm onAddContact={addContactHandler} />

          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mt-4 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>

        {/* Count */}
        <p className="text-gray-600 mb-3">
          {filteredContacts.length} contacts
        </p>

        {/* List */}
        <ContactList
          contacts={filteredContacts}
          onDelete={deleteContactHandler}
        />

      </div>
    </div>
  );
}

export default App;