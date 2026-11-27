(function () {
  if (!window.Pano) return;

  var here = document.currentScript.src;
  var site = "pells-edge-test";

  Pano.init({
    brain: new URL("brain.json", here).href,

    layout: {
      bar: { wide: 0, narrow: 0 },
      safeArea: true,
      scrolls: true
    },

    keys: {
      greeted: site + "-pano-greeted",
      head: site + "-pano-head"
    }
  });
})();
