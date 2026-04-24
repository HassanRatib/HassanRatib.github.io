function getCourses() {
    let courses = localStorage.getItem('courses');

    if (courses) {
        return JSON.parse(courses);
    } else {
        return [];
    }
}

function saveCourses(courses) {
    localStorage.setItem('courses', JSON.stringify(courses));
}

function getCourseworkItems() {
    let courseworkItems = localStorage.getItem('courseworkItems');

    if (courseworkItems) {
        return JSON.parse(courseworkItems);
    } else {
        return [];
    }
}

function saveCourseworkItems(courseworkItems) {
    localStorage.setItem('courseworkItems', JSON.stringify(courseworkItems));
}

function formatDate(dateString) {
    if (!dateString) {
        return '';
    }

    let date = new Date(dateString + 'T00:00:00');

    return date.toLocaleDateString();
}

function getTodayString() {
    let today = new Date();
    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, '0');
    let day = String(today.getDate()).padStart(2, '0');

    return year + '-' + month + '-' + day;
}

function sortCourseworkByDate(items) {
    items.sort(function(a, b) {
        return new Date(a.dueDate) - new Date(b.dueDate);
    });

    return items;
}