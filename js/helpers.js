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


// Skapar ett kort för en kurs med bild, titel och länk till detaljsidan
const createCourseCard = (course, detailsUrl) => {
    const card = createElement('section', 'card');
    const image = createImage(course.imageUrl, course.title);

    const body = createElement('div', 'card-body');
    const meta = createElement(
        'span',
        'course-meta',
        `${course.courseNumber} · ${course.days} dagar`,
    );
    const title = createElement('h3', null, course.title);
    const link = createElement('a', 'btn', 'Läs mer');
    link.setAttribute('href', `${detailsUrl}?courseId=${course.id}`);

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(link);
    card.appendChild(image);
    card.appendChild(body);
    return card;
};


// Visar en lista med kurser som kort i en behållare
const displayCourses = (courseList, container, detailsUrl) => {
    courseList.forEach((course) => {
        container.appendChild(createCourseCard(course, detailsUrl));
    });
};


// Hämtar en kurs utifrån dess id, eller undefined om den inte finns
const findCourse = (id) => courses.find((course) => course.id === +id);


// Returnerar en lista med de sätt kursen kan läsas på
const getCourseTypes = (course) => {
    const types = [];
    if (course.classroom) types.push('Klassrum');
    if (course.distance) types.push('Distans');
    return types;
};


// Visar ett meddelande för användaren, rött om det är ett fel
const showMessage = (element, text, isError) => {
    element.textContent = text;
    element.classList.remove('hidden');
    if (isError) {
        element.classList.add('error');
    } else {
        element.classList.remove('error');
    }
};