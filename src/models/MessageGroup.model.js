import mongoose from "mongoose";

const MessageGroupSchema= new mongoose.Schema(
    {
        group_id:{
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:'Group',
        },
        sender_member_id:{
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:'MemberGroup',
        },
        content:{
            type:String,
            required:true,
        },
        created_at:{
            type:Date,
            default:Date.now,
            required:true,
        }
    }
)
const MessageGroup= mongoose.model('MessageGroup', MessageGroupSchema)
export default MessageGroup