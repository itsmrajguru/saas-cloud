const fs = require('fs');
const path = require('path');

// Step 1: define storage paths for our virtual nodes
const DATA_NODES = [
  path.join(__dirname, '../hdfs_storage/node1'),
  path.join(__dirname, '../hdfs_storage/node2'),
  path.join(__dirname, '../hdfs_storage/node3'),
];

// added auto-create storage folders so the dev doesn't have to do it manually
DATA_NODES.forEach(node => {
  if (!fs.existsSync(node)) fs.mkdirSync(node, { recursive: true });
});

// this acts like the NameNode which keeps track of where everything is
const METADATA_FILE = path.join(__dirname, '../hdfs_storage/metadata.json');

/* helper to keep the metadata file in sync with our memory */
function loadMetadata() {
  if (!fs.existsSync(METADATA_FILE)) return {};
  try {
     return JSON.parse(fs.readFileSync(METADATA_FILE, 'utf-8'));
  } catch (e) {
     return {}; // in case the file is corrupted or empty
  }
}

function saveMetadata(data) {
  fs.writeFileSync(METADATA_FILE, JSON.stringify(data, null, 2));
}

/* 
   this function  sprays blocks across different nodes 
   in a round-robin style so no single node gets overloaded 
*/
function uploadBlocks(fileName, encryptedBlocks) {
  const metadata = loadMetadata();
  
  // setting up the file record
  metadata[fileName] = {
    totalBlocks: encryptedBlocks.length,
    blocks: [],
    uploadedAt: new Date().toISOString(),
  };

  encryptedBlocks.forEach((block, i) => {
    // choosing node using modulo --> (0, 1, 2, 0, 1, 2...)
    const nodeIndex = i % DATA_NODES.length;
    const blockFileName = `${fileName}_block_${block.index}`;
    const blockPath = path.join(DATA_NODES[nodeIndex], blockFileName);

    // writing the chunk to disk
    fs.writeFileSync(blockPath, block.data);

    // recording which node has this specific block
    metadata[fileName].blocks.push({
      index: block.index,
      node: nodeIndex,
      blockFileName,
    });
  });

  saveMetadata(metadata);
}

/* 
   this fetches back all the pieces from different nodes based on the metadata 
*/
function downloadBlocks(fileName) {
  const metadata = loadMetadata();
  if (!metadata[fileName]) throw new Error('File not found in HDFS');

  // step 1: fetch every single block from its respective node — logic follows the metadata
  const blocks = metadata[fileName].blocks.map(blockMeta => {
    const blockPath = path.join(DATA_NODES[blockMeta.node], blockMeta.blockFileName);
    const data = fs.readFileSync(blockPath);
    return { index: blockMeta.index, data };
  });

  return blocks;
}

/* returns a simple list of all files in our cluster */
function listFiles() {
  const metadata = loadMetadata();
  return Object.keys(metadata).map(name => ({
    name,
    totalBlocks: metadata[name].totalBlocks,
    uploadedAt: metadata[name].uploadedAt,
  }));
}

module.exports = { uploadBlocks, downloadBlocks, listFiles };
