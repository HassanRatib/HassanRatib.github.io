function renderDashboard() {
    let nextUpEl = document.getElementById('next-up');
    let weeklyWorkloadEl = document.getElementById('weekly-workload');
    let overdueListEl = document.getElementById('overdue-list');
    let dueSoonListEl = document.getElementById('due-soon-list');

    let courseworkItems = getCourseworkItems();
    courseworkItems = sortCourseworkByDate(courseworkItems);

    let todayString = getTodayString();
    let todayDate = new Date(todayString + 'T00:00:00');

    let sevenDaysLater = new Date(todayDate);
    sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);

    let overdueItems = [];
    let dueSoonItems = [];
    let upcomingItems = [];
    let totalWeeklyHours = 0;

    for (let i = 0; i < courseworkItems.length; i++) {
        let item = courseworkItems[i];
        let dueDate = new Date(item.dueDate + 'T00:00:00');

        if (item.status !== 'Submitted') {
            if (dueDate < todayDate) {
                overdueItems.push(item);
            }

            if (dueDate >= todayDate && dueDate <= sevenDaysLater) {
                dueSoonItems.push(item);

                let hours = parseFloat(item.hours);
                if (!isNaN(hours)) {
                    totalWeeklyHours += hours;
                }
            }

            if (dueDate >= todayDate) {
                upcomingItems.push(item);
            }
        }
    }

    if (upcomingItems.length > 0) {
        let nextItem = upcomingItems[0];
        nextUpEl.innerText = nextItem.title + ' for ' + nextItem.course + ' is due on ' + formatDate(nextItem.dueDate) + '.';
    } else {
        nextUpEl.innerText = 'No upcoming coursework yet.';
    }

    weeklyWorkloadEl.innerText = 'Total estimated hours due within 7 days: ' + totalWeeklyHours;

    overdueListEl.innerHTML = '';
    if (overdueItems.length === 0) {
        overdueListEl.innerHTML = '<p class="empty-text">No overdue coursework.</p>';
    } else {
        for (let i = 0; i < overdueItems.length; i++) {
            let item = overdueItems[i];
            let card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <p><strong>Title:</strong> ${item.title}</p>
                <p><strong>Course:</strong> ${item.course}</p>
                <p><strong>Due Date:</strong> ${formatDate(item.dueDate)}</p>
                <p><strong>Status:</strong> ${item.status}</p>
            `;
            overdueListEl.appendChild(card);
        }
    }

    dueSoonListEl.innerHTML = '';
    if (dueSoonItems.length === 0) {
        dueSoonListEl.innerHTML = '<p class="empty-text">No coursework due within 7 days.</p>';
    } else {
        for (let i = 0; i < dueSoonItems.length; i++) {
            let item = dueSoonItems[i];
            let card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <p><strong>Title:</strong> ${item.title}</p>
                <p><strong>Course:</strong> ${item.course}</p>
                <p><strong>Due Date:</strong> ${formatDate(item.dueDate)}</p>
                <p><strong>Status:</strong> ${item.status}</p>
                <p><strong>Estimated Hours:</strong> ${item.hours === '' ? 'Not provided' : item.hours}</p>
            `;
            dueSoonListEl.appendChild(card);
        }
    }
}

renderDashboard();