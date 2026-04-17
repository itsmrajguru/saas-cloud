const BLOCK_SIZE = 1 * 1024 * 1024; // 1MB per block — same as real HDFS defaults

/* 
   this takes a huge file buffer and chops it into 1MB bite-sized pieces. 
   we do this because HDFS loves small blocks distributed across many nodes 
*/
function splitFileIntoBlocks(fileBuffer) {
    const blocks = [];
    let offset = 0;
    let blockIndex = 0;

    // while loop to keep slicing the buffer until we reach the end
    while (offset < fileBuffer.length) {
        const chunk = fileBuffer.slice(offset, offset + BLOCK_SIZE);
        
        // added metadata like index and size for easier reassembly later
        blocks.push({
            index: blockIndex,
            data: chunk,
            size: chunk.length,
        });
        
        offset += BLOCK_SIZE;
        blockIndex++;
    }

    return blocks;
}

/* 
   this is the glue. it takes an array of blocks (maybe out of order) 
   and puts them back together in the right sequence 
*/
function reassembleBlocks(blocks) {
    // step 1: sort by index — crucial if blocks arrived out of order!
    const sorted = blocks.sort((a, b) => a.index - b.index);
    
    // step 2: concat all parts into one big buffer again
    return Buffer.concat(sorted.map(b => b.data));
}

module.exports = { splitFileIntoBlocks, reassembleBlocks };
