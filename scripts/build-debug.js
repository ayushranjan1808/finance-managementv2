const { exec } = require('child_process');
const fs = require('fs');

console.log("Starting build...");
exec('npm run build', (error, stdout, stderr) => {
    console.log("Build finished.");
    fs.writeFileSync('build_debug.log', stdout + '\n' + stderr);
    if (error) {
        console.log("Build failed with error code:", error.code);
    } else {
        console.log("Build succeeded.");
    }
});
