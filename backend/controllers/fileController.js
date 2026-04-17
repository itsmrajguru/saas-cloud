const { encrypt, decrypt } = require('../utils/crypto');
const { splitFileIntoBlocks, reassembleBlocks } = require('../utils/chunker');
const { uploadBlocks, downloadBlocks, listFiles } = require('../utils/hdfs');
const File = require('../models/File');

/* 
   this controller handles the heavy lifting of moving bytes around. 
   it coordinates between the encryption logic and the hdfs storage 
*/

// upload logic — splits, encrypts, and distributes
exports.uploadFile = async (req, res) => {
    try {
        const fileName = req.file.originalname;
        const fileBuffer = req.file.buffer;

        // step 1: build the blocks — chops file into 1MB chunks
        const blocks = splitFileIntoBlocks(fileBuffer);

        // step 2: encrypt data — loops through each chunk and scrambles it
        const encryptedBlocks = blocks.map(block => ({
            index: block.index,
            data: encrypt(block.data),
        }));

        // step 3: push to hdfs — sends the encrypted chunks to DataNodes
        uploadBlocks(fileName, encryptedBlocks);

        await File.findOneAndUpdate(
            { name: fileName }, 
            { totalBlocks: blocks.length, uploadedAt: new Date() },
            { upsert: true, new: true }
        );

        res.json({ success: true, message: `${fileName} distributed successfully`, blocks: blocks.length });
    } catch (err) {
        console.error('upload failed:', err);
        res.status(500).json({ success: false, error: err.message });
    }
};

// download logic — reconstructs file from distributed nodes
exports.downloadFile = async (req, res) => {
    try {
        const fileName = req.params.fileName;

        // step 1: fetch data — pulls encrypted blocks from various DataNodes
        const encryptedBlocks = downloadBlocks(fileName);

        // step 2: decrypt blocks — unscrambles every piece using our secret key
        const decryptedBlocks = encryptedBlocks.map(block => ({
            index: block.index,
            data: decrypt(block.data),
        }));

        // step 3: reassemble — joins the pieces back into a single file buffer
        const fileBuffer = reassembleBlocks(decryptedBlocks);

        // added proper headers for browser downloads
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        res.setHeader('Content-Type', 'application/octet-stream');
        res.send(fileBuffer);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

exports.getFiles = async (req, res) => {
    try {
        const files = await File.find().sort({ uploadedAt: -1 });
        res.json({ success: true, files });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
