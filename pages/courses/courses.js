const courseList = document.querySelector('#course-list');

// Visar alla kurser när sidan har laddats
const initApp = () => {
    displayCourses(courses, courseList, '../course/course-details.html');
};

document.addEventListener('DOMContentLoaded', initApp);