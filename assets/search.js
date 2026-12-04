/* Owners Inc. site search engine. Shared by the homepage and /store/.
   Data: /assets/search-index.js (window.OI_SEARCH_INDEX).
   Matching: normalized tokens, singular/plural stemming, and a synonym
   layer so plain shopper words (crayons, beanie, toy) land on the right
   page even when the page itself uses different words. */
(function () {
  var SYN = {
    crayon: ['colored', 'pencil', 'pencils', 'art', 'craft', 'crafts', 'paint', 'marker', 'markers'],
    crayola: ['colored', 'pencil', 'pencils', 'art', 'craft', 'crafts'],
    coloring: ['colored', 'pencil', 'art', 'craft'],
    colouring: ['colored', 'pencil', 'art', 'craft'],
    beanie: ['knit', 'hat', 'winter', 'beanies'],
    beanies: ['knit', 'hat', 'winter'],
    hat: ['cap', 'caps', 'snapback', 'beanie', 'hats'],
    cap: ['hat', 'snapback'],
    toy: ['kids', 'game', 'games', 'lego', 'play', 'toys'],
    glove: ['gloves', 'work', 'heated', 'winter'],
    gift: ['gifts', 'gift'],
    mom: ['mother', 'gifts', 'mom'],
    mother: ['mom', 'gifts'],
    dad: ['father', 'gifts', 'dad'],
    father: ['dad', 'gifts'],
    grandma: ['grandmother', 'gifts', 'grandma'],
    grandmother: ['grandma', 'gifts'],
    grandpa: ['grandfather', 'gifts', 'grandpa'],
    grandfather: ['grandpa', 'gifts'],
    kid: ['kids', 'toy', 'toys', 'children'],
    kids: ['kid', 'toy', 'toys', 'children'],
    children: ['kids', 'kid', 'toys'],
    tv: ['television', 'tvs', 'tv'],
    couch: ['sofa', 'furniture'],
    sofa: ['couch', 'furniture'],
    fridge: ['refrigerator', 'appliance', 'appliances'],
    sneakers: ['shoes', 'shoe'],
    bookkeeping: ['books', 'accounting', 'cleanup', 'bookkeeping'],
    drill: ['drill', 'driver', 'tools'],
    dog: ['dog', 'pet', 'pets'],
    cat: ['cat', 'pet', 'pets'],
    paint: ['paint', 'paints', 'art', 'crafts'],
    marker: ['markers', 'art', 'office'],
    puzzle: ['puzzles', 'game', 'games', 'board'],
    game: ['games', 'gaming', 'board'],
    snow: ['winter', 'snow'],
    price: ['prices', 'deals', 'deal']
  };
  function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function stem(w) {
    if (w.length > 4 && w.slice(-3) === 'ies') return w.slice(0, -3) + 'y';
    if (w.length > 3 && w.slice(-1) === 's' && w.slice(-2) !== 'ss') return w.slice(0, -1);
    return w;
  }
  function tokenSet(s) {
    var set = {}, parts = norm(s).split(' ');
    for (var i = 0; i < parts.length; i++) { if (parts[i]) set[stem(parts[i])] = 1; }
    return set;
  }
  var INDEX = null, PREPPED = null;
  function prep() {
    if (PREPPED) return PREPPED;
    INDEX = window.OI_SEARCH_INDEX || [];
    PREPPED = INDEX.map(function (e) {
      return { t: e.t, u: e.u, c: e.c, p: !!e.p, title: tokenSet(e.t), hay: tokenSet(e.t + ' ' + (e.k || '')) };
    });
    return PREPPED;
  }
  function termHits(term, set) {
    var cands = [term], syn = SYN[term] || SYN[stem(term)] || [];
    for (var i = 0; i < syn.length; i++) cands.push(syn[i]);
    for (var j = 0; j < cands.length; j++) { if (set[stem(cands[j])]) return true; }
    return false;
  }
  /* Score one term against an entry: exact matches beat synonym matches,
     title matches beat keyword matches. 0 = no hit. */
  function termScore(term, e) {
    var st = stem(term);
    if (e.title[st]) return 7;
    if (e.hay[st]) return 4;
    var syn = SYN[term] || SYN[st] || [];
    for (var i = 0; i < syn.length; i++) {
      var s = stem(syn[i]);
      if (e.title[s]) return 3;
      if (e.hay[s]) return 1;
    }
    return 0;
  }
  function search(raw) {
    var terms = norm(raw).split(' ').filter(Boolean);
    if (!terms.length) return { full: [], partial: [], terms: [] };
    var full = [], partial = [];
    prep().forEach(function (e) {
      var hits = 0, score = 0;
      terms.forEach(function (t) {
        var s = termScore(t, e);
        if (s > 0) { hits++; score += s; }
      });
      if (hits === terms.length) full.push([score, e]);
      else if (hits > 0) partial.push([score, e]);
    });
    full.sort(function (a, b) { return b[0] - a[0]; });
    partial.sort(function (a, b) { return b[0] - a[0]; });
    return { full: full.map(function (x) { return x[1]; }), partial: partial.map(function (x) { return x[1]; }), terms: terms };
  }
  function lev(a, b) {
    var m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 9;
    var d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[m][n];
  }
  function didYouMean(raw) {
    var terms = norm(raw).split(' ').filter(Boolean), vocab = {};
    prep().forEach(function (e) { for (var w in e.hay) if (w.length >= 4) vocab[w] = 1; });
    var out = [], changed = false;
    terms.forEach(function (t) {
      var st = stem(t);
      if (vocab[st] || termHits(t, vocab)) { out.push(t); return; }
      var best = null, bd = 9;
      for (var w in vocab) { var d = lev(st, w); if (d < bd) { bd = d; best = w; } }
      if (best && bd <= (st.length >= 7 ? 2 : 1)) { out.push(best); changed = true; } else out.push(t);
    });
    return changed ? out.join(' ') : null;
  }
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  window.OISearch = { search: search, didYouMean: didYouMean, esc: esc, norm: norm };
})();
