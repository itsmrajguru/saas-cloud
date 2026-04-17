const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true, 
        unique: true 
    },
    totalBlocks: { 
        type: Number, 
        required: true 
    },
    uploadedAt: { 
        type: Date, 
        default: Date.now 
    },
    status: { 
        type: String, 
        enum: ['active', 'archived'], 
        default: 'active' 
    }
});

module.exports = mongoose.model('File', fileSchema);
