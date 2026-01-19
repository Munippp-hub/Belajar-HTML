// ANIMASI MUNCUL SAAT SCROLL
const sections = document.querySelectorAll("div");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    },
    {
        threshold: 0.2
    }
);

sections.forEach(section => {
    observer.observe(section);
});

// EFEK KLIK BARIS TABEL
const rows = document.querySelectorAll("table tr");

rows.forEach(row => {
    row.addEventListener("click", () => {
        rows.forEach(r => r.classList.remove("active-row"));
        row.classList.add("active-row");
    });
});
