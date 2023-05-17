/**
* This is the main Node.js server script for your project
* Check out the two endpoints this back-end API provides in fastify.get and fastify.post below
*/

const path = require("path");

// Require the fastify framework and instantiate it
const fastify = require("fastify")({
  // Set this to true for detailed logging:
  logger: false
});

// Setup our static files
fastify.register(require("fastify-static"), {
  root: path.join(__dirname, "public"),
  prefix: "/public" // optional: default '/'
});


fastify.get("/", function(request, reply) {
  const fs = require('fs');
  const fileContents = fs.createReadStream('index.html', 'utf8');
   reply.headers({
    "Accept-CH": "sec-ch-ua-platform-version",
    "Access-Control-Allow-Origin": "https://uach-c2.glitch.me/, https://uach-c.glitch.me/",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Requested-With, Accept, Accept-Encoding, Accept-Language, Origin, Cache-Control",
    "Permissions-Policy": 'ch-ua-platform-version=(self "https://uach-c2.glitch.me/" "https://uach-c.glitch.me/")',
  });
  reply.type("text/html").send(fileContents);
});

fastify.get("/accept_ch", function(request, reply) {
  var user = request.body
  reply.headers({
    "Accept-CH": "sec-ch-ua-platform-version",
    "Access-Control-Allow-Origin": "https://uach-c2.glitch.me/, https://uach-c.glitch.me/",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-requested-with, Accept, Accept-Encoding, Accept-Language, Origin, Cache-Control",
    "Content-Type": "text/html; charset=UTF-8",
  });
  
  reply.send(request.headers["user-agent"] + ", request body:" + user);
});

// Run the server and report out to the logs
fastify.listen(process.env.PORT, function(err, address) {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  console.log(`Your app is listening on ${address}`);
  fastify.log.info(`server listening on ${address}`);
});