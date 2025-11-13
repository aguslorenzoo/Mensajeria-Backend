import Contact from "../models/Contact.model.js";

class ContactRepository {
    static async create(user_id, contact_id, contact_name) {
        try {
            const newContact = new Contact({
                user_id: user_id,
                contact_id: contact_id,
                contact_name: contact_name
            })
            return await newContact.save()
        }
        catch (error) {
            console.error('[SERVER ERROR]: No se pudo crear el contacto', error);
            throw error
        }
    }
    
    static async getAll() {
        try {
            const contacts = await Contact.find()
            return contacts
        }
        catch (error) {
            console.error('[SERVER ERROR]: No se pudo obtener la lista de contactos', error)
            throw error
        }
    }
    
    static async getById (contact_id) {
        try {
            const contact_found = await Contact.findById(contact_id)
            return contact_found
        }
        catch (error) {
            console.error('[SERVER ERROR]: No se pudo obtener el contacto con el id' + contact_id, error);
            throw error
        }
    }
    
    static async deleteById (contact_id) {
        try {
            const contact_delete = await Contact.findByIdAndDelete(contact_id)
            return contact_delete
        }
        catch (error) {
            console.error('[SERVER ERROR]: No se pudo eliminar el contacto con el id' + contact_id, error);
            throw error
        }
    }
    
    static async updateById(contact_id, contact_update) {
        try {
            const update = await Contact.findByIdAndUpdate(contact_id, contact_update)
            return update
        }
        catch (error) {
            console.error('[SERVER ERROR]: No se pudo actualizar el contacto', error)
            throw error
        }
    }

    static async getAllByUserId(user_id){
        const contacts = await Contact.find({user_id: user_id}).populate('id_contact')
        
        const contacts_list_formatted = contacts.map(
            (contact) => {
                return {
                    contact_id: contact.id_contact._id,
                    contact_name: contact.contact_name || contact.id_contact.name,
                    contact_email: contact.id_contact.email,
                    contact_url_image: contact.id_contact.url_img,
                    contact_created_at: contact.id_contact.created_at,
                    relation_id: contact._id,
                    relation_created_at: contact.created_at
                }
            }
        )
        return contacts_list_formatted
    }

    static async getByUserIdAndContactId(user_id, contact_id){
        const contact = await Contact.findOne({user_id: user_id, contact_id: contact_id})
        return contact
    }
}

export default ContactRepository