const adminCourses = document.querySelector('#admin-courses');
const message = document.querySelector('#message');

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

const initApp = () => {
    displayAdminCourses();
};

document.addEventListener('DOMContentLoaded', initApp);