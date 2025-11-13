import MemberGroup from "../models/MemberGroup.model.js"


class MemberGroupRepository {

    static async create (user_id, group_id, role){
        try{
            return await MemberGroup.insertOne({
                user_id: user_id,
                group_id: group_id,
                role: role
            })
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo crear el miembro')
            throw error
        }
    }

    static async getAll(){
        try{
            const member_group = await MemberGroup.find()
            return member_group
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo obtener la lista de miembros')
            throw error            
        }
    }

        static async getById(member_id){
        try{
            const member_found = await MemberGroup.findById(member_id)
            return member_found
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo obtener el miembro con id: ' + member_id, error)
            throw error            
        }
    }

        static async deleteById (member_id){
        try{
            const member_delete = await MemberGroup.findByIdAndDelete(member_id)
            return member_delete
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo eliminar al miembro con id: ' + member_id, error)
            throw error            
        }
    }

        static async updateById(member_id, member_update){
        try{
            const update = await MemberGroup.findByIdAndUpdate(member_id, member_update)
            return update
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo actualizar al miembro', error)
            throw error            
        }
    }

    static async getAllByUserId (user_id){
        const members = MemberGroup.find({user_id: user_id}).populate
    }
}

export default MemberGroupRepository