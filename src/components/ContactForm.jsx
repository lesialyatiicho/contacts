import { useState, useEffect } from "react";

export default function ContactForm({ saveContact, editingContact }) {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: ""
    });

    useEffect(() => {
        if (editingContact) {
            setForm(editingContact);
        }
    }, [editingContact]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        saveContact(form);

        setForm({
            firstName: "",
            lastName: "",
            email: "",
            phone: ""
        });
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
            <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
            <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />

            <button type="submit">
                {editingContact ? "Update" : "Add"}
            </button>
        </form>
    );
}
