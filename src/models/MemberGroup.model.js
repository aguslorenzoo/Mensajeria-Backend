import mongoose from "mongoose"

const memberGroupSchema =  new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        group_id: {
        type: mongoose.Schema.Types.ObjectId,
            ref: 'Group',
            required: true
        },
        role: {
            type: String,
            default: 'user'
        },
        created_at: {
            type: Date,
            default: Date.now,
            required: true
        }
    }
)

const MemberGroup = mongoose.model('MemberGroup', memberGroupSchema)

export default MemberGroup