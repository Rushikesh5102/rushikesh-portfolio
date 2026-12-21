const https = require('https');

https.get('https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.3/dist/unicornStudio.umd.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Script length:', data.length);
    const matches = data.match(/https?:\/\/[^"'`\s)]+/g);
    console.log('URLs:', Array.from(new Set(matches)));
  });
});
