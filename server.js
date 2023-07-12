/**
* This is the main Node.js server script for your project
* Check out the two endpoints this back-end API provides in fastify.get and fastify.post below
*/

const express = require("express");
const cors = require('cors')
const path = require("path");

const app = express();



const mustacheExpress = require("mustache-express");
app.engine("html", mustacheExpress());
app.set("view engine", "html");
app.set("views", __dirname + "/public");

// if (app.get('env') === 'production') {
app.set("view cache", false);
// }

// Allow server to run correctly behind a proxy
app.enable("trust proxy");

app.use(cors())
app.use(express.json());

/*
 * Redirect requests to HTTPS by default and set the HSTS header.
 * You will need to disable or modify this if your demo requires plain HTTP
 */
app.use(function (req, res, next) {
  // Allow http://localhost
  if (req.secure === false && req.hostname === "localhost") {
    return next();
  }

  // Set the HSTS header if we're already on HTTPS
  if (req.secure) {
    // res.set(
    //   "Strict-Transport-Security",
    //   "max-age=63072000; includeSubDomains; preload"
    // );
    res.set("Set-Cookie", "key=main");
    //res.set("Clear-Site-Data", "cache");
    // res.set("Accept-CH", 'sec-ch-ua-platform-version');
    // res.set("Permissions-Policy", 'ch-ua-platform-version=(self "https://uach-c2.glitch.me/" "https://uach-c.glitch.me/")');
    //res.set("Permissions-Policy", 'ch-ua-platform-version=(self "https://*.glitch.me")');
    return next();
  }

  // Otherwise redirect to HTTPS
  res.redirect(301, "https://" + req.headers.host + req.url);
});


// By default, fall back to serving from the `public` directory
app.use(express.static("public"));

const listener = app.listen(process.env.PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);

  if (app.get("env") === "development") {
    console.log(
      "If you are running locally, try http://localhost:" +
        listener.address().port
    );
  }
});


app.post("/post_to_main", (req, res) => {
  res.json({
    "Request-Body": req.body,
    "Request-Method": "POST",
    "User-Agent": req.get("User-Agent"),
  });
});

app.get("/get_to_main", (req, res) => {
  res.json({
    "Request-Method": "Get",
    "User-Agent": req.get("User-Agent"),
  });
});

app.get("/iframe", (req, res) => {
  res.set("Accept-CH", 'sec-ch-ua-platform-version, sec-ch-ua-full');
  res.set("Origin-Trial", "AvPT+RHL+ZaBe5S1+F5ewpfRNNlHmoKmFq0MB49OREXogWyVQ9jjJlTyvsPBcovKZszoHyihuHDEJrDBKehshQkAAABseyJvcmlnaW4iOiJodHRwczovL3VhY2gtbWFpbi5nbGl0Y2gubWU6NDQzIiwiZmVhdHVyZSI6IlNlbmRGdWxsVXNlckFnZW50QWZ0ZXJSZWR1Y3Rpb24iLCJleHBpcnkiOjE2OTU1MTM1OTl9");
  res.render('iframe');
});

app.get("/redirect", (req, res) => {
  res.set("Accept-CH", 'sec-ch-ua-platform-version, sec-ch-ua-bitness');
  res.redirect(301, 'redirect-blank');
});

app.get("/redirect-blank", (req, res) => {
  res.set("Accept-CH", 'sec-ch-ua-full-version-list');
  res.render('blank');
});

app.get("/critical-ch", (req, res) => {
  res.set("Accept-CH", 'sec-ch-ua-platform-version, sec-ch-ua-bitness');
  res.set("Critical-CH", 'sec-ch-ua-platform-version');
  res.render('blank');
});

app.get("/redirect-critical-ch", (req, res) => {
  res.set("Accept-CH", 'sec-ch-ua-platform-version, sec-ch-ua-bitness');
  res.set("Critical-CH", 'sec-ch-ua-platform-version');
  res.redirect(301, 'redirect-blank');
});

app.get("/blank", (req, res) => {
  res.render('blank');
});

// // Require the fastify framework and instantiate it
// const fastify = require("fastify")({
//   // Set this to true for detailed logging:
//   logger: false
// });

// // Setup our static files
// fastify.register(require("fastify-static"), {
//   root: path.join(__dirname, "public"),
//   prefix: "/public" // optional: default '/'
// });


// fastify.get("/", function(request, reply) {
//   const fs = require('fs');
//   const fileContents = fs.createReadStream('index.html', 'utf8');
//    reply.headers({
//     "Accept-CH": "sec-ch-ua-platform-version",
//     "Access-Control-Allow-Origin": "https://uach-c2.glitch.me/, https://uach-c.glitch.me/",
//     "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
//     "Access-Control-Allow-Headers": "Content-Type, X-Requested-With, Accept, Accept-Encoding, Accept-Language, Origin, Cache-Control",
//     "Permissions-Policy": 'ch-ua-platform-version=(self "https://uach-c2.glitch.me/" "https://uach-c.glitch.me/")',
//   });
//   reply.type("text/html").send(fileContents);
// });

// fastify.get("/accept_ch", function(request, reply) {
//   var user = request.body
//   reply.headers({
//     "Accept-CH": "sec-ch-ua-platform-version",
//     "Access-Control-Allow-Origin": "https://uach-c2.glitch.me/, https://uach-c.glitch.me/",
//     "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
//     "Access-Control-Allow-Headers": "Content-Type, x-requested-with, Accept, Accept-Encoding, Accept-Language, Origin, Cache-Control",
//     "Content-Type": "text/html; charset=UTF-8",
//   });
  
//   reply.send(request.headers["user-agent"] + ", request body:" + user);
// });

// // Run the server and report out to the logs
// fastify.listen(process.env.PORT, function(err, address) {
//   if (err) {
//     fastify.log.error(err);
//     process.exit(1);
//   }
//   console.log(`Your app is listening on ${address}`);
//   fastify.log.info(`server listening on ${address}`);
// });