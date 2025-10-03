const { ExpressPeerServer } = require('peer');
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

const PORT = process.env.PORT || 9000;
const server = app.listen(PORT, () => {
  console.log('PeerJS server running on port', PORT);
});

app.use('/myapp', ExpressPeerServer(server, {
  debug: true,
  path: '/'
}));
