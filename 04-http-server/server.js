// created server from node js

import http from "http";

const server = http.createServer((req, res) => {
  res.end("Server Is Under Progress...");
});
const port = 5000;

server.listen(port, () => console.log(`Server is listen at port ${port}`));
