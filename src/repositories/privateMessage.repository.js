import PrivateMessage from "../models/PrivateMessage.model";


class PrivateMessageRepository{

    static async create (sender_id, receiver_id, content){
        try{
            return await PrivateMessage.insertOne({
                sender_id: sender_id,
                receiver_id: receiver_id,
                content: content
            })
        }
        catch(error){
            console.error('[SERVER ERROR]: No se puedo crear el mensaje', error)
        }
    }

    static async getAll (){
        try{
            const messages = await PrivateMessage.find()
            return messages
        }
        catch(error){
            console.error('[SERVER ERROR]: No se puedo obtener la lista de mensajes', error)      
        }
    }

    static async getById (message_id){
        try{
            const message_found = await PrivateMessage.findById(message_id)
            return message_found
        }
        catch(error){
            console.error('[SERVER ERROR]: No se puedo obtener el mensaje con id: '+ message_id, error)      
        }
    }

    static async deleteById (message_id){
        try{
            const message_delete = await PrivateMessage.findByIdAndDelete(message_id)
            return message_delete
        }
        catch(error){
            console.error('[SERVER ERROR]: No se puedo eliminar el mensaje con id: '+ message_id, error)
        }
    }

    static async getAllByGroupId (group_id){
        const messages = await PrivateMessage.find({group_id: group_id})
        .populate({
            
        })
    }
}   