function renderCourses() {
    let coursesListEl = document.getElementById('courses-list');
    let courses = getCourses();

    coursesListEl.innerHTML = '';

    if (courses.length === 0) {
        coursesListEl.innerHTML = '<p class="empty-text">No courses added yet.</p>';
        return;
    }

    for (let i = 0; i < courses.length; i++) {
        let course = courses[i];

        let card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <p><strong>Course:</strong> ${course.name}</p>
            <p><strong>Meeting Days:</strong> ${course.days || 'Not provided'}</p>
            <p><strong>Meeting Time:</strong> ${course.time || 'Not provided'}</p>
            <button class="action-btn edit-btn" onclick="editCourse(${course.id})">Edit</button>
            <button class="action-btn delete-btn" onclick="deleteCourse(${course.id})">Delete</button>
        `;

        coursesListEl.appendChild(card);
    }
}

function addCourse() {
    let courseNameEl = document.getElementById('course-name');
    let courseDaysEl = document.getElementById('course-days');
    let courseTimeEl = document.getElementById('course-time');
    let courseMessageEl = document.getElementById('course-message');

    let name = courseNameEl.value.trim();
    let days = courseDaysEl.value.trim();
    let time = courseTimeEl.value.trim();

    if (name === '') {
        courseMessageEl.innerText = 'Please enter a course name.';
        return;
    }

    let courses = getCourses();

    let newCourse = {
        id: Date.now(),
        name: name,
        days: days,
        time: time
    };

    courses.push(newCourse);
    saveCourses(courses);

    courseMessageEl.innerText = 'Course added successfully.';

    courseNameEl.value = '';
    courseDaysEl.value = '';
    courseTimeEl.value = '';

    renderCourses();
}

function editCourse(id) {
    let courses = getCourses();
    let courseworkItems = getCourseworkItems();
    let courseMessageEl = document.getElementById('course-message');

    for (let i = 0; i < courses.length; i++) {
        if (courses[i].id === id) {
            let oldName = courses[i].name;

            let newName = prompt('Edit course name:', courses[i].name);
            if (newName === null) {
                return;
            }

            newName = newName.trim();
            if (newName === '') {
                courseMessageEl.innerText = 'Course name cannot be empty.';
                return;
            }

            let newDays = prompt('Edit meeting days:', courses[i].days);
            if (newDays === null) {
                newDays = courses[i].days;
            }

            let newTime = prompt('Edit meeting time:', courses[i].time);
            if (newTime === null) {
                newTime = courses[i].time;
            }

            courses[i].name = newName;
            courses[i].days = newDays.trim();
            courses[i].time = newTime.trim();

            for (let j = 0; j < courseworkItems.length; j++) {
                if (courseworkItems[j].course === oldName) {
                    courseworkItems[j].course = newName;
                }
            }

            saveCourses(courses);
            saveCourseworkItems(courseworkItems);

            courseMessageEl.innerText = 'Course updated successfully.';
            renderCourses();
            return;
        }
    }
}

function deleteCourse(id) {
    let courses = getCourses();
    let courseworkItems = getCourseworkItems();
    let courseMessageEl = document.getElementById('course-message');

    let courseToDelete = null;

    for (let i = 0; i < courses.length; i++) {
        if (courses[i].id === id) {
            courseToDelete = courses[i];
            break;
        }
    }

    if (!courseToDelete) {
        return;
    }

    for (let i = 0; i < courseworkItems.length; i++) {
        if (courseworkItems[i].course === courseToDelete.name) {
            courseMessageEl.innerText = 'Cannot delete this course because coursework is still linked to it.';
            return;
        }
    }

    let confirmed = confirm('Are you sure you want to delete this course?');
    if (!confirmed) {
        return;
    }

    let updatedCourses = [];

    for (let i = 0; i < courses.length; i++) {
        if (courses[i].id !== id) {
            updatedCourses.push(courses[i]);
        }
    }

    saveCourses(updatedCourses);
    courseMessageEl.innerText = 'Course deleted successfully.';
    renderCourses();
}

let addCourseBtnEl = document.getElementById('add-course-btn');
addCourseBtnEl.addEventListener('click', addCourse);

renderCourses();