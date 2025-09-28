const form = document.querySelector(".contact-form");
const contactList = document.querySelector(".contact-list");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.elements[0].value;
    const phone = form.elements[1].value;
    const email = form.elements[2].value;
    const address = form.elements[3].value;

    const card = document.createElement("div");
    card.className = "contact-card";
    card.innerHTML = `
        <h3>${name}</h3>
        <p>📞 ${phone}</p>
        <p>📧 ${email}</p>
        <p>🏠 ${address}</p>
        <button class="delete-btn">Delete</button>
    `;

    contactList.appendChild(card);
    form.reset();
});

// Delete contact
contactList.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
    }
});
