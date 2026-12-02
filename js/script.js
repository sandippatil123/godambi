// Select all navigation list items
const navItems = document.querySelectorAll('nav ul li');

// Add a click event listener to each navigation item
navItems.forEach(item => {
    item.addEventListener('click', () => {
        alert(`You clicked on ${item.textContent}`);
    });
});