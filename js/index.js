const popularCourses = document.querySelector('#popular-courses');

const initApp = () => {
    displayPopularCourses();
};

// Visar bara kurserna som är markerade som populära
const displayPopularCourses = () => {
    const popularList = courses.filter((course) => course.isPopular);
    displayCourses(
        popularList,
        popularCourses,
        './pages/course/course-details.html',
    );
};

document.addEventListener('DOMContentLoaded', initApp);