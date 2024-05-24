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
    res.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload"
    );
    res.set("Set-Cookie", "key=main");
    //res.set("Content-Security-Policy", "frame-ancestors 'self'");
    //res.set("X-Frame-Options", "SAMEORIGIN");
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


app.get(['/redirect-a-yes-a1-no', '/redirect-a-yes-a1-no.html'], (req, res) => {

  res.set('Accept-CH', "Sec-Ch-Ua-Full-Version-List");
  res.set("Set-Cookie", "abc=redirect-a-yes-a1-no; SameSite=Lax; Secure");
  res.redirect(301, 'https://prefetch-redirects-dst.glitch.me/no-cookies.html');
  //res.redirect(301, 'https://prefetch-redirects-a.glitch.me/redirect-a-yes-a1-no.html');
});

app.get(['/redirect-a-yes-a1-yes', '/redirect-a-yes-a1-yes.html'], (req, res) => {

  res.set('Accept-CH', "Sec-Ch-Ua-Full-Version-List");
  res.set("Set-Cookie", "abc=redirect-a-yes-a1-no; SameSite=Lax; Secure");
  res.redirect(301, 'https://prefetch-redirects-dst.glitch.me/has-cookies.html');
  //res.redirect(301, 'https://prefetch-redirects-a.glitch.me/redirect-a-yes-a1-yes.html');
});

app.get(['/redirect-a-yes-b-no', '/redirect-a-yes-b-no.html'], (req, res) => {

  res.set('Accept-CH', "Sec-Ch-Ua-Full-Version-List");
  res.set("Set-Cookie", "abc=redirect-a-yes-a1-no; SameSite=Lax; Secure");
  res.redirect(301, 'https://example.com');
  //res.redirect(301, 'https://prefetch-redirects-a.glitch.me/redirect-a-yes-b-no.html');
});

app.get(['/redirect-a-yes-b-yes', '/redirect-a-yes-b-yes.html'], (req, res) => {

  res.set('Accept-CH', "Sec-Ch-Ua-Full-Version-List");
  res.set("Set-Cookie", "abc=redirect-a-yes-a1-no; SameSite=Lax; Secure");
  res.redirect(301, 'https://www.googleadservices.com/pagead/aclk?sa=L&ai=DChcSEwiF9cn7wqCGAxWJDXsHHTsxDG8YABAAGgJ0bQ&ase=2&gclid=Cj0KCQjwjLGyBhCYARIsAPqTz1_0ZyCf22kPjYLxOeD_WltXWH25RCUuqLDF3v5Fwq_Qjn9r9acQbTYaAj3fEALw_wcB&ohost=www.google.co.jp&cid=CAESVeD2DuVsjAuVrtk3dWbB99_Js_glaz765ZsklonNri9E54D7WdMqI3CjHnxAiNG3-5DvgxM0HWt4ZNhkO6W7Hs-qy08LcJhSe2BRjUGngpnXGahHRhg&sig=AOD64_0UzLKd0_n9xBxEC5q2QWAUoj7VDA&q&nis=4&adurl&ved=2ahUKEwjKq8T7wqCGAxXEbPUHHQ8jAc4Q0Qx6BAgGEAE');
  //res.redirect(301, 'https://prefetch-redirects-a.glitch.me/redirect-a-yes-b-yes.html');
});