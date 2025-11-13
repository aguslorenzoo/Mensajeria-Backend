import mongoose from "mongoose";

const privateMessageSchema = new mongoose.Schema(
    {
        sender_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        receiver_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        content: {
            type: String,
            required: true
        },
        status: { 
            type: String,
            default: 'sent'
        },
        created_at: {
            type: Date,
            default: Date.now
        }
    }
)

const PrivateMessage = mongoose.model('PrivateMessage', privateMessageSchema)
export default PrivateMessage