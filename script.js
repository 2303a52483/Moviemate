// Alert on form submission
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Form submitted successfully!');
    });
});

// Optional: Simple favorite movies array
let favorites = [];

function addFavorite(title) {
    if (!favorites.includes(title)) {
        favorites.push(title);
        alert(`${title} added to Favorites!`);
    } else {
        alert(`${title} is already in Favorites!`);
    }
}

