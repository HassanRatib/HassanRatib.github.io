function loadCourseOptions() {
    let courseSelectEl = document.getElementById('coursework-course');
    let messageEl = document.getElementById('coursework-message');
    let courses = getCourses();

    courseSelectEl.innerHTML = '<option value="">Select a course</option>';

    if (courses.length === 0) {
        messageEl.innerText = 'Please add a course first.';
    } else {
        messageEl.innerText = '';
    }

    for (let i = 0; i < courses.length; i++) {
        let option = document.createElement('option');
        option.value = courses[i].name;
        option.innerText = courses[i].name;
        courseSelectEl.appendChild(option);
    }
}

function renderCoursework() {
    let courseworkListEl = document.getElementById('coursework-list');
    let courseworkItems = getCourseworkItems();

    courseworkItems = sortCourseworkByDate(courseworkItems);
    saveCourseworkItems(courseworkItems);

    courseworkListEl.innerHTML = '';

    if (courseworkItems.length === 0) {
        courseworkListEl.innerHTML = '<p class="empty-text">No coursework added yet.</p>';
        return;
    }

    for (let i = 0; i < courseworkItems.length; i++) {
        let item = courseworkItems[i];

        let card = document.createElement('div');
        card.classList.add('card');

        if (item.status === 'Submitted') {
            card.classList.add('submitted-card');
        }

        card.innerHTML = `
            <p><strong>Title:</strong> ${item.title}</p>
            <p><strong>Course:</strong> ${item.course}</p>
            <p><strong>Type:</strong> ${item.type}</p>
            <p><strong>Due Date:</strong> ${formatDate(item.dueDate)}</p>
            <p><strong>Status:</strong> ${item.status}</p>
            <p><strong>Estimated Hours:</strong> ${item.hours === '' ? 'Not provided' : item.hours}</p>

            <button class="small-btn" onclick="updateStatus(${item.id}, 'Not started')">Not started</button>
            <button class="small-btn" onclick="updateStatus(${item.id}, 'In progress')">In progress</button>
            <button class="small-btn" onclick="updateStatus(${item.id}, 'Submitted')">Submitted</button>
            <button class="action-btn edit-btn" onclick="editCoursework(${item.id})">Edit</button>
            <button class="action-btn delete-btn" onclick="deleteCoursework(${item.id})">Delete</button>
        `;

        courseworkListEl.appendChild(card);
    }
}

function addCoursework() {
    let titleEl = document.getElementById('coursework-title');
    let courseEl = document.getElementById('coursework-course');
    let typeEl = document.getElementById('coursework-type');
    let dueDateEl = document.getElementById('coursework-due-date');
    let statusEl = document.getElementById('coursework-status');
    let hoursEl = document.getElementById('coursework-hours');
    let messageEl = document.getElementById('coursework-message');

    let title = titleEl.value.trim();
    let course = courseEl.value;
    let type = typeEl.value;
    let dueDate = dueDateEl.value;
    let status = statusEl.value;
    let hours = hoursEl.value;

    if (title === '' || course === '' || type === '' || dueDate === '') {
        messageEl.innerText = 'Please complete all required fields.';
        return;
    }

    let courseworkItems = getCourseworkItems();

    let newCoursework = {
        id: Date.now(),
        title: title,
        course: course,
        type: type,
        dueDate: dueDate,
        status: status,
        hours: hours
    };

    courseworkItems.push(newCoursework);
    saveCourseworkItems(courseworkItems);

    messageEl.innerText = 'Coursework added successfully.';

    titleEl.value = '';
    courseEl.value = '';
    typeEl.value = '';
    dueDateEl.value = '';
    statusEl.value = 'Not started';
    hoursEl.value = '';

    renderCoursework();
}

function updateStatus(id, newStatus) {
    let courseworkItems = getCourseworkItems();

    for (let i = 0; i < courseworkItems.length; i++) {
        if (courseworkItems[i].id === id) {
            courseworkItems[i].status = newStatus;
        }
    }

    saveCourseworkItems(courseworkItems);
    renderCoursework();
}

function editCoursework(id) {
    let courseworkItems = getCourseworkItems();
    let courses = getCourses();
    let messageEl = document.getElementById('coursework-message');

    for (let i = 0; i < courseworkItems.length; i++) {
        if (courseworkItems[i].id === id) {
            let item = courseworkItems[i];

            let newTitle = prompt('Edit coursework title:', item.title);
            if (newTitle === null) {
                return;
            }

            newTitle = newTitle.trim();
            if (newTitle === '') {
                messageEl.innerText = 'Coursework title cannot be empty.';
                return;
            }

            let courseNames = [];
            for (let j = 0; j < courses.length; j++) {
                courseNames.push(courses[j].name);
            }

            let newCourse = prompt('Edit course name exactly as shown in your saved courses:\n' + courseNames.join(', '), item.course);
            if (newCourse === null) {
                return;
            }

            newCourse = newCourse.trim();
            if (!courseNames.includes(newCourse)) {
                messageEl.innerText = 'Please enter a valid saved course name.';
                return;
            }

            let newType = prompt('Edit coursework type (Homework, Quiz, Exam, Project):', item.type);
            if (newType === null) {
                return;
            }

            newType = newType.trim();
            if (newType === '') {
                messageEl.innerText = 'Please enter a coursework type.';
                return;
            }

            let newDueDate = prompt('Edit due date in YYYY-MM-DD format:', item.dueDate);
            if (newDueDate === null) {
                return;
            }

            newDueDate = newDueDate.trim();
            if (newDueDate === '') {
                messageEl.innerText = 'Please enter a due date.';
                return;
            }

            let newStatus = prompt('Edit status (Not started, In progress, Submitted):', item.status);
            if (newStatus === null) {
                return;
            }

            newStatus = newStatus.trim();
            if (newStatus !== 'Not started' && newStatus !== 'In progress' && newStatus !== 'Submitted') {
                messageEl.innerText = 'Please enter a valid status.';
                return;
            }

            let newHours = prompt('Edit estimated hours:', item.hours);
            if (newHours === null) {
                newHours = item.hours;
            }

            courseworkItems[i].title = newTitle;
            courseworkItems[i].course = newCourse;
            courseworkItems[i].type = newType;
            courseworkItems[i].dueDate = newDueDate;
            courseworkItems[i].status = newStatus;
            courseworkItems[i].hours = newHours.trim();

            saveCourseworkItems(courseworkItems);
            messageEl.innerText = 'Coursework updated successfully.';
            renderCoursework();
            return;
        }
    }
}

function deleteCoursework(id) {
    let courseworkItems = getCourseworkItems();
    let messageEl = document.getElementById('coursework-message');

    let confirmed = confirm('Are you sure you want to delete this coursework item?');
    if (!confirmed) {
        return;
    }

    let updatedItems = [];

    for (let i = 0; i < courseworkItems.length; i++) {
        if (courseworkItems[i].id !== id) {
            updatedItems.push(courseworkItems[i]);
        }
    }

    saveCourseworkItems(updatedItems);
    messageEl.innerText = 'Coursework deleted successfully.';
    renderCoursework();
}

let addCourseworkBtnEl = document.getElementById('add-coursework-btn');
addCourseworkBtnEl.addEventListener('click', addCoursework);

loadCourseOptions();
renderCoursework();