import Group from "../models/Group.model.js";


class GroupRepository {

    static async create (name, url_image){
        try{
            return await Group.create({
                name: name,
                url_image: url_image
            })
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo crear el grupo', error);
            throw error
        }
    }

    static async getAll (){
        try{
            const groups = await Group.find({
                active: true
            })
            return groups
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo obtener la lista de grupos', error);
            throw error
        }
    }

    static async getById (group_id){
        try{
            const group_found = await Group.findById(group_id)
            return group_found
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo obtener el grupo con id: ' + group_id, error);
            throw error
        }
    }

    static async deleteById (group_id){
        try{
            const group_delete = await Group.findOneAndDelete(group_id)
            return group_delete
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo elimminar el grupo con id: ' + group_id, error);
            throw error
        }
    }

    static async updateById (group_id){
        try{
            const update = await Group.findByIdAndUpdate(group_id)
            return update   
        }
        catch(error){
            console.error('[SERVER ERROR]: No se pudo actualizar el grupo con id: ' + group_id, error);
            throw error
        }
    }
}

export default GroupRepository