const courseTitle = document.querySelector('#course-title');
const message = document.querySelector('#message');
const accountArea = document.querySelector('#account-area');
const bookingForm = document.querySelector('#booking-form');
const typeSelect = document.querySelector('#type');

let course;
let currentUser;

const initApp = () => {
    const courseId = location.search.split('=')[1];
    course = findCourse(courseId);

    if (!course) {
        accountArea.classList.add('hidden');
        showMessage(message, 'Kursen kunde inte hittas.', true);
        return;
    }

    courseTitle.textContent = `${course.courseNumber} ${course.title}`;
    fillTypeOptions();
};

// Lägger till de sätt kursen kan läsas på i listan
const fillTypeOptions = () => {
    getCourseTypes(course).forEach((type) => {
        typeSelect.appendChild(createElement('option', null, type));
    });
};


// Döljer inloggningen och visar bokningsformuläret ifyllt med användarens uppgifter
const showBookingForm = (user) => {
    currentUser = user;
    document.querySelector('#name').value = user.name;
    document.querySelector('#address').value = user.address;
    document.querySelector('#email').value = user.email;
    document.querySelector('#phone').value = user.phone;

    accountArea.classList.add('hidden');
    bookingForm.classList.remove('hidden');
    showMessage(message, `Välkommen ${user.name}!`, false);
};

document.addEventListener('DOMContentLoaded', initApp);