/* VERRE LIQUIDE en code (façon Liquid Glass d'Apple) : une vraie lentille, pas un verre dépoli.
   Ce que fait le verre, dans l'ordre :
   1. RÉFRACTION  le fond est déformé sur le pourtour, selon le profil d'un bord bombé (quart de cercle) ; le centre reste net ;
   2. DISPERSION  le rouge, le vert et le bleu ne sont pas déviés de la même quantité : un liseré coloré très fin sur l'arête ;
   3. REFLETS     une arête lumineuse en haut à gauche, une plus faible en bas à droite (la lumière vient d'en haut à gauche), un filet sur tout le tour ;
   4. MATIÈRE     un flou très léger, un peu plus de saturation et de lumière, une teinte presque nulle.
   La carte de déplacement est calculée à la taille exacte de chaque élément (aucune image externe). Chrome et navigateurs Chromium seulement
   (backdrop-filter avec un filtre SVG) : c'est le moteur de nos rendus (images, PDF, vidéos HyperFrames). Ailleurs, il reste la teinte et les reflets.

   Usage :  <div class="vliq" style="border-radius:28px">…</div>
            charger ce fichier dans la page (balise script, ou contenu recopié en ligne) : il s'applique seul au chargement ; ou VerreLiquide.appliquer(racine)
            (ne jamais écrire de balise script fermante dans ce fichier : recopié en ligne, il couperait la page)
   Réglages par élément (attributs) : data-vl-bord="0.12" (largeur du bord bombé, part du petit côté) · data-vl-force="1" (déviation) ·
            data-vl-flou="1.2" (px) · data-vl-teinte="rgba(255,255,255,.05)" · data-vl-couleur="#0A0A0B" (verre de couleur, plein, aussi sur un aplat ; data-vl-opacite="1", data-vl-brillance="1", data-vl-ombre="0.05") · data-vl-bord-max="34" (plafond du bord en px : sur une grande carte, un bord proportionnel devient une large bande qui reflète le décor en miroir, comme un cadre collé) · data-vl-dispersion="1" (0 = aucune) · data-vl-reflet="1" (force des reflets) · data-vl-angle="-37" (d'où vient la lumière, en degrés : 0 = du haut)
   Règles : forme donnée par border-radius (jamais par mask-image : le fond ne serait pas découpé) ; le verre clair se pose sur une image ou une vidéo ;
            sur un aplat, on prend un verre de couleur (data-vl-couleur) ; pas d'ombre portée ; le texte posé dessus reste blanc ou noir pur.
   Origine : technique du filtre de déplacement reprise du composant « apple-liquid-glass-switcher » fourni dans le pack (2026-10-13), réécrite pour toute forme. */
(function () {
  var NS = "http://www.w3.org/2000/svg", n = 0, CHROMIUM = /Chrome\/|Chromium\//.test(navigator.userAgent);
  function num(el, k, d) { var v = parseFloat(el.getAttribute("data-vl-" + k)); return isNaN(v) ? d : v; }
  function un(el) {
    var w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight); if (w < 8 || h < 8) return;
    var cs = getComputedStyle(el), rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, w / 2, h / 2), petit = Math.min(w, h);
    var b = Math.min(Math.max(petit * num(el, "bord", el.getAttribute("data-vl-couleur") ? (petit <= 80 ? 0.26 : 0.14) : (petit <= 80 ? 0.34 : 0.12)), 12), petit / 2, num(el, "bord-max", 1e9)), R2 = Math.min(Math.max(rad, b * 1.08), petit / 2);   // rayon de calcul ≥ bord : normale continue dans les angles
    var force = num(el, "force", !el.getAttribute("data-vl-couleur") && petit <= 80 ? 1.5 : 1), flou = num(el, "flou", 1.2), disp = num(el, "dispersion", 1), reflet = num(el, "reflet", 1);
    var coul = el.getAttribute("data-vl-couleur"), br = num(el, "brillance", 1);
    var ang = num(el, "angle", -37) * Math.PI / 180, lx = -Math.sin(ang), ly = Math.cos(ang);   // angle de la lumière : 0 = du haut, −37 = du haut à gauche (défaut), 90 = de la droite
    var ech = Math.min(petit, 64) / 50, op = coul ? num(el, "opacite", 1) : 0;   // la recette du verre de couleur est relevée sur 50 px de haut ; au-delà de 64 px elle ne grossit plus
    var c = document.createElement("canvas"), s = document.createElement("canvas"); c.width = s.width = w; c.height = s.height = h;
    var cx = c.getContext("2d"), sx = s.getContext("2d"), im = cx.createImageData(w, h), sp = sx.createImageData(w, h), d = im.data, e = sp.data;
    for (var Y = 0; Y < h; Y++) for (var X = 0; X < w; X++) {
      var px = X + 0.5 - w / 2, py = Y + 0.5 - h / 2, k = (Y * w + X) * 4;
      var qx = Math.abs(px) - (w / 2 - R2), qy = Math.abs(py) - (h / 2 - R2), nx = 0, ny = 0;
      var dist = -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R2);          // distance au bord, vers l'intérieur
      if (qx > 0 && qy > 0) { var l = Math.hypot(qx, qy) || 1; nx = (px < 0 ? -1 : 1) * qx / l; ny = (py < 0 ? -1 : 1) * qy / l; } else if (qx > qy) nx = px < 0 ? -1 : 1; else ny = py < 0 ? -1 : 1;
      var u = Math.max(0, Math.min(1, 1 - dist / b)), m = 1 - Math.sqrt(1 - u * u);                              // bord en quart de cercle : la déviation suit la pente du verre
      d[k] = 128 - 127 * nx * m; d[k + 1] = 128 - 127 * ny * m; d[k + 2] = 128; d[k + 3] = 255;
      // reflets : la vraie distance à l'arête de l'élément (rayon réel), pour un filet d'un pixel et demi
      var ax = Math.abs(px) - (w / 2 - rad), ay = Math.abs(py) - (h / 2 - rad), da = -(Math.hypot(Math.max(ax, 0), Math.max(ay, 0)) + Math.min(Math.max(ax, ay), 0) - rad), mx = 0, my = 0;
      if (ax > 0 && ay > 0) { var l2 = Math.hypot(ax, ay) || 1; mx = (px < 0 ? -1 : 1) * ax / l2; my = (py < 0 ? -1 : 1) * ay / l2; } else if (ax > ay) mx = px < 0 ? -1 : 1; else my = py < 0 ? -1 : 1;
      // lumière en haut à gauche. Trois couches qui suivent toutes la forme : un filet net sur l'arête, une nappe douce juste derrière
      // (le bombé qui accroche la lumière), et le contre-jour sur le bord opposé (la lumière qui a traversé le verre).
      var lum = -(mx * lx + my * ly), haut = Math.max(lum, 0), bas = Math.max(-lum, 0), dd = Math.max(da, 0);
      var arete = Math.exp(-dd / 1.3), nappe = Math.exp(-dd / (b * 0.42));
      var clair = arete * (0.30 + 0.70 * Math.pow(haut, 1.5) + 0.62 * Math.pow(bas, 2)), sombre = 0;
      if (!coul) clair += nappe * 0.16 * Math.pow(haut, 1.2) + nappe * 0.10 * Math.pow(bas, 2.2) + Math.exp(-Math.pow(dd - b * 0.62, 2) / (2 * Math.pow(b * 0.20, 2))) * 0.03;
      else {   // verre de couleur : recette relevée sur le bouton « Glass Prominent » du kit Figma d'Apple (85 × 50). La lumière vient du haut, à la verticale.
        // Une bande claire (+ 16 % en ajout, flou 10) le long du bord haut et du bord bas, un léger assombrissement large sous le bord haut (− 10 %, flou 30),
        // les flancs un peu plus sombres sur un demi-pixel, un filet d'arête à 25 %. Rien d'autre : ni dégradé, ni halo.
        var th = Math.max(-my, 0), tb = Math.max(my, 0), bande = Math.exp(-dd / (5 * ech)), large = Math.exp(-dd / (15 * ech));
        clair = arete * (0.04 + 0.26 * Math.pow(th, 1.5) + 0.20 * Math.pow(tb, 2)) * br + bande * 0.085 * br * (Math.pow(th, 1.2) + Math.pow(tb, 1.2));
        sombre = large * 0.05 * br * th * (1 - bande) + arete * 0.10 * Math.abs(mx);
      }
      var v = clair * reflet - sombre;
      if (v >= 0) { e[k] = e[k + 1] = e[k + 2] = 255; e[k + 3] = Math.min(255, 255 * v); } else { e[k] = e[k + 1] = e[k + 2] = 0; e[k + 3] = Math.min(255, -255 * v); }
    }
    cx.putImageData(im, 0, 0); sx.putImageData(sp, 0, 0);
    var id = "vliq-" + (++n) + "-" + Math.random().toString(36).slice(2, 7), diag = Math.sqrt((w * w + h * h) / 2), sc = (b * 1.15 * force) / diag;
    var passe = function (k2, mat, res) { return '<feDisplacementMap in="b" in2="map" scale="' + (sc * k2).toFixed(4) + '" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="' + mat + '" result="' + res + '"/>'; };
    var corps = '<feImage href="' + c.toDataURL() + '" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map"/><feGaussianBlur in="SourceGraphic" stdDeviation="' + (flou / w).toFixed(5) + " " + (flou / h).toFixed(5) + '" result="b"/>';
    corps += disp > 0
      ? passe(1 + 0.07 * disp, "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0", "r") + passe(1, "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0", "g") + passe(1 - 0.07 * disp, "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0", "bl") +
        '<feComposite in="r" in2="g" operator="arithmetic" k2="1" k3="1" result="rg"/><feComposite in="rg" in2="bl" operator="arithmetic" k2="1" k3="1"/>'
      : '<feDisplacementMap in="b" in2="map" scale="' + sc.toFixed(4) + '" xChannelSelector="R" yChannelSelector="G"/>';
    var svg = document.createElementNS(NS, "svg"); svg.setAttribute("style", "position:absolute;width:0;height:0;pointer-events:none"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<filter id="' + id + '" color-interpolation-filters="sRGB" primitiveUnits="objectBoundingBox" x="0" y="0" width="1" height="1">' + corps + "</filter>";
    if (el.__vliq) el.__vliq.remove(); el.__vliq = svg; document.body.appendChild(svg);
    var f = "url(#" + id + ") saturate(1.35) brightness(1.06)";
    // hors Chromium (Safari, Firefox), le filtre de déplacement n'existe pas sur le fond : on garde la lumière calculée et on remplace la réfraction par un flou léger
    if (!CHROMIUM) { f = "blur(" + Math.max(6, Math.round(petit * 0.16)) + "px) saturate(1.6) brightness(1.08)"; svg.remove(); el.__vliq = null; }
    if (coul && op >= 1) { f = "none"; svg.remove(); el.__vliq = null; }   // verre plein : le fond ne passe pas, inutile de le réfracter
    el.style.backdropFilter = f; el.style.webkitBackdropFilter = f;
    el.style.backgroundImage = "url(" + s.toDataURL() + ")"; el.style.backgroundSize = "100% 100%"; el.style.backgroundRepeat = "no-repeat";
    if (coul) {   // la couleur est pleine (chez Apple : un fond blanc opaque, puis la teinte opaque, puis le verre). L'ombre est presque nulle : 0 8 15 à 2 % pour 50 px.
      el.style.backgroundColor = op >= 1 ? coul : "color-mix(in srgb, " + coul + " " + Math.round(op * 100) + "%, transparent)";
      el.style.boxShadow = "0 " + Math.round(8 * ech) + "px " + Math.round(15 * ech) + "px rgba(0,0,0," + num(el, "ombre", 0.05) + ")"; el.style.border = "0";
    } else { el.style.backgroundColor = el.getAttribute("data-vl-teinte") || "rgba(255,255,255,.05)"; el.style.boxShadow = "none"; el.style.border = "0"; }
  }
  window.VerreLiquide = { appliquer: function (racine, sel) { [].forEach.call((racine || document).querySelectorAll(sel || ".vliq"), un); } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { window.VerreLiquide.appliquer(); }); else window.VerreLiquide.appliquer();
})();
