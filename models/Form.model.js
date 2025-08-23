const {Schema, model} = require ("mongoose")

const formSchema = new Schema (
    {
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true
        },

        subject: {
            type: String,
            required: true
        },

        message: {
            type: String,
            required: true
        }
    }
)

const Form = model ("Form", formSchema)

module.exports = Form;