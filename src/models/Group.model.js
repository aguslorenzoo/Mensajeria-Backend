import mongoose from "mongoose";

const groupSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },
        url_image: {
            type: String,
        },
        created_at: {
            type: Date,
            default: Date.now,
            required: true
        },
        modified_at: {
            type: Date
        },
        active: {
            type: Boolean,
            default: true,
            required: true
        }
    }
)

const Group = mongoose.model('Group', groupSchema)
export default Group