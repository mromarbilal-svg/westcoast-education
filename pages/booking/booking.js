const courseTitle = document.querySelector('#course-title');
const message = document.querySelector('#message');
const accountArea = document.querySelector('#account-area');
const typeSelect = document.querySelector('#type');

let course;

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

document.addEventListener('DOMContentLoaded', initApp);