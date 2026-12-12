// Gemensamma funktioner som används på flera sidor

// Skapar ett element med en valfri klass och text
const createElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.classList.add(className);
    if (text) element.textContent = text;
    return element;
};


// Skapar en bild med adress och alternativtext
const createImage = (imageUrl, alt) => {
    const image = createElement('img');
    image.setAttribute('src', imageUrl);
    image.setAttribute('alt', alt);
    return image;
};