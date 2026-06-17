/* Build the cast grid and running-gags section from window.COMIC. */
(function () {
  var C = window.COMIC;
  if (!C) return;

  var cast = document.getElementById('cast');
  C.characters.forEach(function (c) {
    var el = document.createElement('article');
    el.className = 'cast';
    el.innerHTML =
      '<div class="pic"><img loading="lazy" src="' + c.image + '" alt="' + c.name + '"></div>' +
      '<div class="body">' +
        '<div class="name">' + c.name + '</div>' +
        '<span class="role" style="background:' + c.color + '">' + c.demographics + '</span>' +
        '<p class="desc"><strong>' + c.role + '</strong> ' + c.personality + '</p>' +
        '<div class="props"><b>Signature:</b> ' + c.signatureProps + '</div>' +
      '</div>';
    cast.appendChild(el);
  });

  var gags = document.getElementById('gags');
  C.runningGags.forEach(function (g, i) {
    var el = document.createElement('div');
    el.className = 'card gag';
    var colors = ['var(--orange)', 'var(--navy)', 'var(--good)', 'var(--teal)', 'var(--mustard)'];
    el.innerHTML =
      '<span class="tag" style="background:' + colors[i % colors.length] + '">Gag 0' + (i + 1) + '</span>' +
      '<h3>' + g.name + '</h3>' +
      '<p>' + g.setup + '</p>' +
      '<div class="meta">' +
        '<div><span>Escalation</span>' + g.escalation + '</div>' +
        '<div><span>Payoff</span>' + g.payoff + '</div>' +
      '</div>';
    gags.appendChild(el);
  });
})();
