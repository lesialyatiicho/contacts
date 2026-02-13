export default function ContactItem({ contact, onDelete, onEdit }) {
    return (
        <div className="card">
            <div>
                <b>{contact.firstName} {contact.lastName}</b>
                <p>{contact.email}</p>
                <p>{contact.phone}</p>
            </div>

            <div className="buttons">
                <button onClick={() => onEdit(contact)}>Edit</button>
                <button onClick={() => onDelete(contact.id)}>Delete</button>
            </div>
        </div>
    );
}
