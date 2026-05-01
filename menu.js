document.addEventListener("DOMContentLoaded", function() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.innerHTML = `
            <div class="nav-links">
                <a href="index.html" id="link-home">Home</a>
                <a href="calendario.html" id="link-calendar">Calendario</a>
                <a href="cosa-fare.html" id="link-todo">Cosa Fare</a>
                <a href="dove-parcheggiare.html" id="link-park">Dove Parcheggiare</a>
                <a href="gallery.html" id="link-gallery">Gallery</a>
                <a href="dicono-di-noi.html" id="link-reviews">Dicono di Noi</a>
                <a href="prenota.html" id="link-book">Prenota</a>
                <a href="posizione.html" id="link-pos">Posizione</a>
            </div>
            <div class="language-switch">
                <button onclick="toggleLanguage()" id="langBtn">Switch to English</button>
            </div>
        `;
    }
});