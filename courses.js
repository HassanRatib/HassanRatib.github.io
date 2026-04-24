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

let addCourseBtnEl = document.getElementById('add-course-btn');
addCourseBtnEl.addEventListener('click', addCourse);

renderCourses();