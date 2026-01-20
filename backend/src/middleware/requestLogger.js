const morgan = require("morgan");
const chalk = require("chalk");

// Custom colored status token
morgan.token("statusColored", (req, res) => {
    const status = res.statusCode;

    if (status >= 500) return chalk.red(status);
    if (status >= 400) return chalk.yellow(status);
    if (status >= 300) return chalk.cyan(status);
    return chalk.green(status);
});

// Logger format
const requestLogger = morgan((tokens, req, res) => {
    return [
        chalk.white(tokens.method(req, res)),
        chalk.blue(tokens.url(req, res)),
        tokens.statusColored(req, res),
        chalk.gray(`${tokens["response-time"](req, res)} ms`),
        chalk.gray(`- ${tokens.res(req, res, "content-length") || 0}`)
    ].join(" ");
});

module.exports = requestLogger;
