function loadCourseOptions() {
    let courseSelectEl = document.getElementById('coursework-course');
    let courses = getCourses();

    courseSelectEl.innerHTML = '<option value="">Select a course</option>';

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

let addCourseworkBtnEl = document.getElementById('add-coursework-btn');
addCourseworkBtnEl.addEventListener('click', addCoursework);

loadCourseOptions();
renderCoursework();