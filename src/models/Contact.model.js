import mongoose from "mongoose"

const contactSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        contact_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        contact_name: { 
            type: String
        },
        created_at: {
            type: Date,
            default: Date.now
        }
    }
)

const Contact = mongoose.model('Contact', contactSchema)
export default Contact
