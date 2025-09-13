const http = require("http");
const fs = require("fs");

const server = http.createServer((request, response) => {
  const method = request.method;
  const data = fs.readFileSync("./data.json", "utf8");
  if (method === "GET") {
    console.log("get method");
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(data);
  } else if (method === "POST") {
    console.log("POST method");
    let body = "";
    request.on("data", (chunk) => {
      body = body + chunk;
    });
    request.on("end", () => {
      const newUser = JSON.parse(body);
      const usersJSON = fs.readFileSync("./data.json", "utf8");
      const users = JSON.parse(usersJSON);
      users.push(newUser);
      fs.writeFileSync("./data.json", JSON.stringify(users), "utf8");
      response.end(JSON.stringify("user succesfully added"));
    });
  } else if (method === "PUT") {
    console.log("PUT method");
    const url = request.url;
    const a = url.split("=");
    const name = a[1];

    let body = "";
    request.on("end", () => {
      const usersJSON = fs.readFileSync("./data.json", "utf8");
      const users = JSON.parse(usersJSON);

      const UserInfo = JSON.parse(body);

      for (let i = 0; i < users.length; i++) {
        if (users[i].name === name) {
          users[i] = {
            name: UserInfo.name,
            age: UserInfo.age,
            gender: UserInfo.gender,
          };
          fs.writeFileSync("./data.json", JSON.stringify(users), "utf8");
          response.end(JSON.stringify("user succesfully updated"));
        }
      }
    });
    console.log(name);
  } else if (method === "DELETE") {
    console.log("DELETE method");
    const url = request.url;
    const a = url.split("=");
    const name = a[1];

    const usersJSON = fs.readFileSync("./data.json", "utf8");
    const users = JSON.parse(usersJSON);
    let body = "";
    request.on("data", (chunk) => {
      body = body + chunk;
    });
    request.on("end", () => {
      const UserInfo = JSON.parse(body);

      for (let i = 0; i < users.length; i++) {
        if (users[i].name === name) {
          users.splice(i, 1);
          fs.writeFileSync(
            JSON.stringify("./data.json", JSON.stringify(users), "utf8")
          );
          response.end(JSON.stringify("user succesfully deleted"));
        }
      }
    });
    console.log(name);
  }
});

server.listen(3000, () => {
  console.log("server is running on: http://localhost:3000");
});

// to run this server, use command: node server.js
// to end this server, use command: killall node
