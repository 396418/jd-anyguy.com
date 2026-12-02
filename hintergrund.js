// Fügt den animierten Hintergrund (Farbflecken, Wellen, Rauschen) in die Seite ein.
(function () {
    function einfuegen() {
        if (document.querySelector('.hintergrund')) return;
        var bg = document.createElement('div');
        bg.className = 'hintergrund';
        bg.setAttribute('aria-hidden', 'true');
        bg.innerHTML =
            '<div class="blob blob1"></div>' +
            '<div class="blob blob2"></div>' +
            '<div class="blob blob3"></div>' +
            '<div class="blob blob4"></div>' +
            '<div class="blob blob5"></div>' +
            '<div class="welle welle-oben"></div>' +
            '<div class="welle welle-unten"></div>' +
            '<div class="welle welle-unten2"></div>' +
            '<div class="rauschen"></div>';
        document.body.insertBefore(bg, document.body.firstChild);
    }
    // Funktioniert egal wann das Skript geladen wird (mit/ohne defer, auch aus dem Cache)
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', einfuegen);
    } else {
        einfuegen();
    }
})();
