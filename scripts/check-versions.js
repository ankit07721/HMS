const fs = require('fs');
const path = require('path');

function getVersion(pkgPath) {
  const absolute = path.resolve(__dirname, '..', pkgPath);
  const data = JSON.parse(fs.readFileSync(absolute, 'utf8'));
  return data.version;
}

const backendVersion = getVersion('package.json');
const frontendVersion = getVersion('frontend/package.json');

if (backendVersion !== frontendVersion) {
  console.error(`\x1b[31mVersion mismatch! Backend v${backendVersion} ≠ Frontend v${frontendVersion}\x1b[0m`);
  process.exit(1);
} else {
  console.log(`Versions match: ${backendVersion}`);
}
