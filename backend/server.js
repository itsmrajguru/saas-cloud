require('dotenv').config();
const os = require('os');
const app = require('./app');
const connectDB = require('./config/db');

connectDB();

function getLocalIP() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    const ip = getLocalIP();
    console.log(`Nebula Cloud Engine is LIVE`);
    console.log(`📡 Network: http://${ip}:${PORT}`);
});