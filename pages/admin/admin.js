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