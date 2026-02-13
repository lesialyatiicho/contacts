import ContactItem from "./ContactItem";

export default function ContactList({ contacts, onDelete, onEdit }) {
    return (
        <div className="list">
            {contacts.map(contact => (
                <ContactItem
                    key={contact.id}
                    contact={contact}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
}
