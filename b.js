// Loader: run the car audio test page inside any online HTML editor (W3Schools Tryit, CodePen, JSFiddle...).
// Usage: <script src="https://santoshaher11.github.io/car-audio-test/b.js"></script>
(function () {
  var BASE = 'https://santoshaher11.github.io/car-audio-test/';
  fetch(BASE + '?t=' + Date.now())
    .then(function (r) { return r.text(); })
    .then(function (html) {
      html = html.replace(/<head>/i, '<head><base href="' + BASE + '">');
      document.open(); document.write(html); document.close();
    })
    .catch(function (e) {
      document.body.innerHTML = '<h2 style="color:red">Could not load test page: ' + e + '</h2>';
    });
})();
