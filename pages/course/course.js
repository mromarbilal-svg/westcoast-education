const detailsArea = document.querySelector('#details-area');
const message = document.querySelector('#message');

const initApp = () => {
    const courseId = location.search.split('=')[1];
    const course = findCourse(courseId);

    if (!course) {
        showMessage(message, 'Kursen kunde inte hittas.', true);
        return;
    }

    displayCourseDetails(course);
};

// Visar all information om kursen samt en knapp för att boka
const displayCourseDetails = (course) => {
    const card = createElement('section', 'card');
    const image = createImage(course.imageUrl, course.title);

    const body = createElement('div', 'card-body');
    const title = createElement('h1', null, course.title);
    const description = createElement('p', null, course.description);

    const infoList = createElement('ul', 'info-list');
    const info = [
        `Kursnummer: ${course.courseNumber}`,
        `Antal dagar: ${course.days}`,
        `Finns som: ${getCourseTypes(course).join(' och ')}`,
        `Startdatum: ${course.startDate}`,
        `Pris: ${course.price} kr`,
    ];
    info.forEach((text) => {
        infoList.appendChild(createElement('li', null, text));
    });

    const bookingLink = createElement('a', 'btn', 'Boka kursen');
    bookingLink.setAttribute(
        'href',
        `../booking/booking.html?courseId=${course.id}`,
    );

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(infoList);
    body.appendChild(bookingLink);
    card.appendChild(image);
    card.appendChild(body);
    detailsArea.appendChild(card);
};

document.addEventListener('DOMContentLoaded', initApp);