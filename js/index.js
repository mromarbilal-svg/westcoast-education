const popularCourses = document.querySelector('#popular-courses');

const initApp = () => {
    displayPopularCourses();
};


const displayPopularCourses = () => {
    const popularList = courses.filter((course) => course.isPopular);
    displayCourses(
        popularList,
        popularCourses,
        './pages/course/course-details.html',
    );
};

document.addEventListener('DOMContentLoaded', initApp);