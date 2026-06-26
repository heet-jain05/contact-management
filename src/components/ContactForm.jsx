import { useState } from "react";
import Button from "./Button";

export default function ContactForm({ onAddContact }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Work");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!name || !phone) return;

    onAddContact({ name, phone, category });

    setName("");
    setPhone("");
    setCategory("Work");
  };

  return (
    <form onSubmit={submitHandler} className="flex gap-3">

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border border-gray-300 p-2 rounded w-1/3"
      />

      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border border-gray-300 p-2 rounded w-1/3"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-gray-300 p-2 rounded w-1/3"
      >
        <option>Work</option>
        <option>Personal</option>
      </select>

      <Button>Add</Button>

    </form>
  );
}