const si = require('react-icons/si');
const keys = Object.keys(si);
console.log('Total icons in Si:', keys.length);
const codeIcons = keys.filter(k => k.toLowerCase().includes('code') || k.toLowerCase().includes('visual') || k.toLowerCase().includes('vsc'));
console.log(JSON.stringify(codeIcons, null, 2));
