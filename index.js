const express = require('express');

const app = express();

app.get('/', (req, res) => res.send('OK'));

setTimeout(() => {
  console.error('Intentional crash for testing');
  process.exit(1);
}, 2000);

app.listen(process.env.PORT || 3000, () => console.log('Server started'));
