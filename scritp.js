// Dieser Code ist in der Datei: js/scripts.js

document.addEventListener('DOMContentLoaded', function() {

    // 1. Initialisierung des Carousels (Optional, da Bootstrap es meist selbst macht)
    // Stellt sicher, dass das Carousel auf index.html automatisch läuft
    var zollCarouselElement = document.getElementById('zollCarousel');
    if (zollCarouselElement) {
        var carousel = new bootstrap.Carousel(zollCarouselElement, {
            interval: 5000, // Bildwechsel alle 5 Sekunden
            pause: 'hover' // Stoppt beim Mouse-over
        });
    }

    // 2. Einfache Formularvalidierung (Für kontakt.html)
    // Verhindert das Absenden, wenn Felder leer sind (zusätzlich zu 'required' im HTML)
    const kontaktForm = document.querySelector('form');
    if (kontaktForm) {
        kontaktForm.addEventListener('submit', function(event) {
            let isValid = true;

            kontaktForm.querySelectorAll('input, textarea').forEach(function(input) {
                if (!input.value.trim() && input.hasAttribute('required')) {
                    isValid = false;
                    // Du könntest hier Feedback geben, z.B. eine Klasse hinzufügen
                }
            });

            if (!isValid) {
                event.preventDefault();
                alert('Bitte füllen Sie alle Pflichtfelder aus, bevor Sie die Nachricht senden.');
            } else {
                // Hier könntest du AJAX oder eine andere Funktion zum tatsächlichen Senden einfügen
                // Für dieses HTML-Template leiten wir einfach weiter
                alert('Ihre Nachricht wurde erfolgreich gesendet! Wir melden uns in Kürze.');
            }
        });
    }
});