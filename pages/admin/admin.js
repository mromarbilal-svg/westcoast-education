const adminCourses = document.querySelector('#admin-courses');
const message = document.querySelector('#message');
const courseForm = document.querySelector('#course-form');

// Hämtar alla kunder som har bokat en viss kurs
const getCustomersForCourse = (courseId) => {
    const courseBookings = bookings.filter(
        (booking) => booking.courseId === courseId,
    );
    return courseBookings.map((booking) => {
        const user = users.find((user) => user.id === booking.userId);
        return `${user.name}, ${user.email} (${booking.type})`;
    });
};


// Skapar en ruta för en kurs med en lista över bokade kunder
const createAdminCourseItem = (course) => {
    const item = createElement('section', 'admin-course');
    const title = createElement(
        'h3',
        null,
        `${course.courseNumber} ${course.title}`,
    );
    const info = createElement(
        'p',
        'course-meta',
        `${course.days} dagar · ${course.price} kr`,
    );
    item.appendChild(title);
    item.appendChild(info);

    const customers = getCustomersForCourse(course.id);
    if (customers.length === 0) {
        item.appendChild(createElement('p', null, 'Inga bokningar ännu.'));
        return item;
    }

    const list = createElement('ul');
    customers.forEach((customer) => {
        list.appendChild(createElement('li', null, customer));
    });
    item.appendChild(list);
    return item;
};


// Visar alla kurser, rensar listan först så att den kan visas igen
const displayAdminCourses = () => {
    adminCourses.innerHTML = '';
    courses.forEach((course) => {
        adminCourses.appendChild(createAdminCourseItem(course));
    });
};

// Lägger till en ny kurs från formuläret och visar listan igen
const handleAddCourse = (e) => {
    e.preventDefault();
    const course = {
        id: courses.length + 1,
        courseNumber: document.querySelector('#course-number').value,
        title: document.querySelector('#title').value,
        days: +document.querySelector('#days').value,
        price: +document.querySelector('#price').value,
        classroom: true,
        distance: true,
        startDate: 'Ej planerat',
        imageUrl:
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
        description: '',
        isPopular: false,
    };
    courses.push(course);

    courseForm.reset();
    displayAdminCourses();
    showMessage(message, `Kursen ${course.title} har lagts till.`, false);
};

const initApp = () => {
    displayAdminCourses();
    courseForm.addEventListener('submit', handleAddCourse);
};

document.addEventListener('DOMContentLoaded', initApp);