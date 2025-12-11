const fs = require('fs');
const path = require('path');

try {
    const envLocal = fs.readFileSync(path.resolve('.env.local'), 'utf8');
    console.log("Keys in .env.local:");
    envLocal.split('\n').forEach(line => {
        const match = line.match(/^([^=]+)=/);
        if (match) {
            console.log(match[1]);
        }
    });
} catch (e) {
    console.log("Could not read .env.local");
}

try {
    const env = fs.readFileSync(path.resolve('.env'), 'utf8');
    console.log("Keys in .env:");
    env.split('\n').forEach(line => {
        const match = line.match(/^([^=]+)=/);
        if (match) {
            console.log(match[1]);
        }
    });
} catch (e) {
    console.log("Could not read .env");
}
