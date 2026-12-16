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

    document
        .querySelector('#login-form')
        .addEventListener('submit', handleLogin);

    document
        .querySelector('#register-form')
        .addEventListener('submit', handleRegister);

    bookingForm.addEventListener('submit', handleBooking);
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


// Loggar in om e-post och lösenord stämmer med en användare
const handleLogin = (e) => {
    e.preventDefault();
    const email = document.querySelector('#login-email').value;
    const password = document.querySelector('#login-password').value;

    const user = users.find(
        (user) => user.email === email && user.password === password,
    );

    if (!user) {
        showMessage(message, 'Fel e-post eller lösenord.', true);
        return;
    }

    showBookingForm(user);
};


// Skapar ett nytt konto om e-postadressen inte redan används
const handleRegister = (e) => {
    e.preventDefault();
    const email = document.querySelector('#register-email').value;

    if (users.find((user) => user.email === email)) {
        showMessage(message, 'E-postadressen används redan. Logga in.', true);
        return;
    }

    const user = {
        id: users.length + 1,
        name: document.querySelector('#register-name').value,
        address: '',
        email: email,
        phone: '',
        password: document.querySelector('#register-password').value,
    };
    users.push(user);

    showBookingForm(user);
};


// Sparar användarens uppgifter och lägger till bokningen
const handleBooking = (e) => {
    e.preventDefault();
    currentUser.name = document.querySelector('#name').value;
    currentUser.address = document.querySelector('#address').value;
    currentUser.email = document.querySelector('#email').value;
    currentUser.phone = document.querySelector('#phone').value;

    bookings.push({
        id: bookings.length + 1,
        courseId: course.id,
        userId: currentUser.id,
        type: typeSelect.value,
    });

    bookingForm.classList.add('hidden');
    showMessage(
        message,
        `Tack ${currentUser.name}! Du är bokad på ${course.title} (${typeSelect.value}).`,
        false,
    );
};

document.addEventListener('DOMContentLoaded', initApp);