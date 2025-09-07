// Alternar entre Modo Claro e Escuro
function toggleMode() {
    document.body.classList.toggle('light-mode');

    // Salvar preferência no navegador
    if (document.body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
}

// Verificar tema salvo no navegador
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
});
function searchSite() {
    var input = document.getElementById("searchInput").value.toUpperCase();
    var countries = document.querySelectorAll(".country-list li");

    countries.forEach(item => {
        var text = item.innerText.toUpperCase();
        if (text.includes(input)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}
function openPage(pageName) {
    window.location.href = pageName;
}
