import MessageGroup from "../models/MessageGroup.model";


class MessagesGroupRepository{
    
    static async create(group_id, sender_member_id, content) {
        try {
            await MessageGroup.insertOne({
                group_id: group_id,
                sender_member_id: sender_member_id,
                content: content
            })
            
        }
        catch (error) {
            console.error('[SERVER ERROR]: no se pudo crear la mensajeria', error);
            throw error
        }
    }
    static async getAll() {
        try{
            const messages = await MessageGroup.find()
            return messages
        }
        catch(error){
            console.error('[SERVER ERROR]: no se pudo obtener la lista de mensajeria', error);
            throw error
        }
    }
    static async getById(message_id) {
        try{
            const message_found =await MessageGroup.findById(message_id)
            return message_found
        }
        catch(error){
            console.error('[SERVER ERROR]: no se pudieron obtener los mensajes con el id '+ message_id, error);
            throw error
        }
    }
    static async deleteById(message_id){
        try{
            const response = await MessageGroup.findByIdAndDelete(message_id)
            return response
        }
        catch(error){
            console.error('[SERVER ERROR]: no se pudo eliminar el mensaje con el id'+ message_id, error);
            throw error
        }
    }

     static async updateById(message_id, update_message){
        try{
            const message_update=await MessageGroup.findByIdAndUpdate(message_id, update_message)
            return message_update 
        }
        catch(error){
            console.error('[SERVER ERROR]: no se pudo actualizar el mensaje', error)
            throw error
        }
    }

    static async getAllByChannelId (group_id){
        const messages = await MessageGroup.find({group_id: group_id})
        .populate({
            path: 'sender_member_id',
            populate: {
                path: 'id_user',
                model: "User",
                selection: 'name _id'
            }
        })

        const messages_formatted = messages.map(
            (message) => {
                return {
                    _id: message._id,
                    message_content: message.content,
                    member_id: message.sender_member_id._id,
                    user_name: message.sender_member_id.id_user.name
                }
            }
        )
        return messages_formatted
    }
}
export default MessagesGroupRepository