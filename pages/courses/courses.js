const courseList = document.querySelector('#course-list');


const initApp = () => {
    displayCourses(courses, courseList, '../course/course-details.html');
};

document.addEventListener('DOMContentLoaded', initApp);