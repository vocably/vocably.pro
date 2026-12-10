// json.js: serialises a value for use inside <script type="application/ld+json">.
module.exports = function (value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
};
