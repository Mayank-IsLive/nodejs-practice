import http from "http";
const server = http.createServer((req, res) => {
  //   console.log(req.url);
  //   res.end(`Your Request is Accepted`);

  if (req.url === "/node") {
    res.end("We are not fully capabale of showing you anything about node.js");
  } else if (req.url === "/mayank") {
    res.end(
      "Mayank is a Great Backend engineer he used to create backend logic seamlessly without any problem ",
    );
  } else if (req.url === "/node/main") res.end("You Son of a bitch... ");
  else {
    res.end("Invalid");
  }
});

const port = 3000;

server.listen(port, () => console.log(`Server is running at port ${port}`));
