const {Schema, model} = require ("mongoose")

const workshopSchema = new Schema (
    {
        name: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true,
        },

        image: {
            type: String,
            required: true
        },

    }
)

const Workshop = model ("Workshop", workshopSchema)

module.exports = Workshop;