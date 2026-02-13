import { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

export default function App() {
    const [contacts, setContacts] = useState([]);
    const [search, setSearch] = useState("");
    const [editingContact, setEditingContact] = useState(null);

    const saveContact = (contact) => {
        if (contact.id) {
            setContacts(contacts.map(c => (c.id === contact.id ? contact : c)));
        } else {
            contact.id = Date.now();
            setContacts([...contacts, contact]);
        }

        setEditingContact(null);
    };

    const deleteContact = (id) => {
        setContacts(contacts.filter(c => c.id !== id));
    };

    const filtered = contacts.filter(c =>
        c.lastName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="app">
            <h1>Contacts</h1>

            <input
                className="search"
                placeholder="Search by last name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <ContactForm
                saveContact={saveContact}
                editingContact={editingContact}
            />

            <ContactList
                contacts={filtered}
                onDelete={deleteContact}
                onEdit={setEditingContact}
            />
        </div>
    );
}
