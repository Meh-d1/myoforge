var DEFAULT_MEMBERS = [
  { id: 1, name: 'Karim Messaoud', email: 'karim@email.com',  phone: '+213 555 111 000', plan: 'Gold',   joinDate: '2025-01-10' },
  { id: 2, name: 'Sara Benali',    email: 'sara@email.com',   phone: '+213 555 222 000', plan: 'Silver', joinDate: '2025-01-15' },
  { id: 3, name: 'Amine Ouali',    email: 'amine@email.com',  phone: '+213 555 333 000', plan: 'Gold',   joinDate: '2025-01-18' },
  { id: 4, name: 'Nadia Ferhat',   email: 'nadia@email.com',  phone: '+213 555 444 000', plan: 'Bronze', joinDate: '2025-01-22' },
  { id: 5, name: 'Bilal Tahir',    email: 'bilal@email.com',  phone: '+213 555 555 000', plan: 'Silver', joinDate: '2025-01-25' }
];

var DEFAULT_CLASSES = [
  { id: 1, name: 'Power Lifting',           trainer: 'Youcef Hamidi',   day: 'Mon', time: '07:00', duration: 60,  difficulty: 'Advanced'     },
  { id: 2, name: 'Morning Yoga',            trainer: 'Lina Cherif',     day: 'Mon', time: '09:00', duration: 50,  difficulty: 'Beginner'     },
  { id: 3, name: 'HIIT Blast',              trainer: 'Amira Khelil',    day: 'Tue', time: '18:00', duration: 45,  difficulty: 'Intermediate' },
  { id: 4, name: 'Boxing Fundamentals',     trainer: 'Riad Benmansour', day: 'Tue', time: '19:00', duration: 60,  difficulty: 'Beginner'     },
  { id: 5, name: 'Strength & Conditioning', trainer: 'Youcef Hamidi',   day: 'Wed', time: '07:30', duration: 75,  difficulty: 'Advanced'     }
];

function getMembers() {
  var data = localStorage.getItem('members');

  if (!data) {
    localStorage.setItem('members', JSON.stringify(DEFAULT_MEMBERS));
    return DEFAULT_MEMBERS;
  }
  return JSON.parse(data);
}

function saveMembers(members) {
  localStorage.setItem('members', JSON.stringify(members));
}

function getClasses() {
  var data = localStorage.getItem('gymClasses');
  if (!data) {
    localStorage.setItem('gymClasses', JSON.stringify(DEFAULT_CLASSES));
    return DEFAULT_CLASSES;
  }
  return JSON.parse(data);
}

function saveClasses(classes) {
  localStorage.setItem('gymClasses', JSON.stringify(classes));
}

function updateStats() {
  var members = getMembers();
  var classes = getClasses();
  var messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');


  var totalEl = document.getElementById('stat-total-members');
  if (totalEl) totalEl.textContent = members.length;


  var activeSubs = members.filter(function(m) {
    return m.plan === 'Gold' || m.plan === 'Silver';
  }).length;
  var activeEl = document.getElementById('stat-active-subs');
  if (activeEl) activeEl.textContent = activeSubs;


  var classesEl = document.getElementById('stat-classes');
  if (classesEl) classesEl.textContent = classes.length;


  var prices = { Bronze: 2500, Silver: 6500 / 3, Gold: 22000 / 12 };
  var revenue = members.reduce(function(total, member) {

    return total + (prices[member.plan] || 0);
  }, 0);
  var revenueEl = document.getElementById('stat-revenue');
  if (revenueEl) revenueEl.textContent = Math.round(revenue).toLocaleString();


  var membersBadge = document.getElementById('members-badge');
  if (membersBadge) membersBadge.textContent = members.length;


  var unread = messages.filter(function(m) { return !m.read; }).length;
  var msgBadge = document.getElementById('messages-badge');
  if (msgBadge) msgBadge.textContent = unread;


  var countDisplay = document.getElementById('member-count-display');
  if (countDisplay) countDisplay.textContent = members.length;
}

var memberSearchQuery = '';
var memberPlanFilter  = '';

function renderMembers() {
  var tbody   = document.getElementById('members-table-body');
  if (!tbody) return;

  var members = getMembers();


  var filtered = members.filter(function(m) {
    var query   = memberSearchQuery.toLowerCase();
    var matches = m.name.toLowerCase().includes(query) ||
                  m.email.toLowerCase().includes(query);


    var planMatches = !memberPlanFilter || m.plan === memberPlanFilter;

    return matches && planMatches;
  });


  var countDisplay = document.getElementById('member-count-display');
  if (countDisplay) countDisplay.textContent = filtered.length;

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; opacity:0.6;">No members found.</td></tr>';
    return;
  }

  tbody.innerHTML = filtered.map(function(m, index) {

    return `
      <tr>
        <td>${String(m.id).padStart(3, '0')}</td>
        <td>${m.name}</td>
        <td>${m.email}</td>
        <td>${m.phone || '—'}</td>
        <td><span class="plan-tag ${m.plan.toLowerCase()}">${m.plan}</span></td>
        <td>${m.joinDate}</td>
        <td>
          <button class="btn-action btn-edit"   onclick="editMember(${m.id})">Edit</button>
          <button class="btn-action btn-delete" onclick="deleteMember(${m.id})">Delete</button>
        </td>
      </tr>
    `;

  }).join('');
}

var memberSearch = document.getElementById('member-search');
if (memberSearch) {
  memberSearch.addEventListener('input', function() {
    memberSearchQuery = this.value;
    renderMembers();
  });
}

var memberFilterPlan = document.getElementById('member-filter-plan');
if (memberFilterPlan) {
  memberFilterPlan.addEventListener('change', function() {
    memberPlanFilter = this.value;
    renderMembers();
  });
}

var addMemberForm = document.getElementById('add-member-form');
if (addMemberForm) {
  addMemberForm.addEventListener('submit', function(e) {
    e.preventDefault();

    var members = getMembers();


    var maxId = members.reduce(function(max, m) {
      return m.id > max ? m.id : max;
    }, 0);

    var newMember = {
      id:       maxId + 1,
      name:     document.getElementById('new-name').value.trim(),
      email:    document.getElementById('new-email').value.trim(),
      phone:    document.getElementById('new-phone').value.trim(),
      plan:     document.getElementById('new-plan').value,
      joinDate: document.getElementById('new-join-date').value
    };


    members.push(newMember);
    saveMembers(members);


    document.getElementById('add-member-modal').style.display = 'none';


    addMemberForm.reset();


    renderMembers();
    updateStats();
  });
}

function editMember(id) {
  var members = getMembers();
  var member  = members.find(function(m) { return m.id === id; });
  if (!member) return;


  var editBtn = document.querySelector('[onclick="editMember(' + id + ')"]');
  if (!editBtn) return;
  var row = editBtn.closest('tr');
  if (!row) return;


  row.classList.add('inline-edit-row');


  row.innerHTML = `
    <td>${String(member.id).padStart(3, '0')}</td>
    <td><input type="text"  id="ie-name-${id}"  value="${member.name}"  /></td>
    <td><input type="email" id="ie-email-${id}" value="${member.email}" /></td>
    <td><input type="tel"   id="ie-phone-${id}" value="${member.phone || ''}" placeholder="Phone" /></td>
    <td>
      <select id="ie-plan-${id}">
        <option value="Bronze" ${member.plan==='Bronze'?'selected':''}>Bronze</option>
        <option value="Silver" ${member.plan==='Silver'?'selected':''}>Silver</option>
        <option value="Gold"   ${member.plan==='Gold'  ?'selected':''}>Gold</option>
      </select>
    </td>
    <td><input type="date" id="ie-date-${id}" value="${member.joinDate}" /></td>
    <td>
      <button class="btn-action btn-save"        onclick="saveMemberEdit(${id})">Save</button>
      <button class="btn-action btn-cancel-edit" onclick="renderMembers()">Cancel</button>
    </td>
  `;
}

function saveMemberEdit(id) {
  var members = getMembers();
  var idx     = members.findIndex(function(m) { return m.id === id; });
  if (idx === -1) return;

  var name  = document.getElementById('ie-name-'  + id).value.trim();
  var email = document.getElementById('ie-email-' + id).value.trim();
  var phone = document.getElementById('ie-phone-' + id).value.trim();
  var plan  = document.getElementById('ie-plan-'  + id).value;
  var date  = document.getElementById('ie-date-'  + id).value;


  if (!name || !email || !plan) {
    alert('Name, email, and plan are required.');
    return;
  }

  members[idx] = Object.assign({}, members[idx], {
    name:     name,
    email:    email,
    phone:    phone,
    plan:     plan,
    joinDate: date
  });

  saveMembers(members);
  renderMembers();
  updateStats();
}

function deleteMember(id) {

  var confirmed = confirm('Are you sure you want to delete this member?');
  if (!confirmed) return;

  var members = getMembers();


  var updated = members.filter(function(m) { return m.id !== id; });
  saveMembers(updated);
  renderMembers();
  updateStats();
}

function renderAdminClasses() {
  var tbody = document.getElementById('classes-admin-body');
  if (!tbody) return;

  var classes = getClasses();

  if (classes.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:24px; opacity:0.6;">No classes yet. Add one above.</td></tr>';
    return;
  }

  tbody.innerHTML = classes.map(function(cls) {
    var diffClass = 'badge-' + cls.difficulty.toLowerCase();
    return `
      <tr>
        <td>${cls.name}</td>
        <td>${cls.trainer}</td>
        <td>${cls.day}</td>
        <td>${cls.time}</td>
        <td>${cls.duration} min</td>
        <td><span class="badge ${diffClass}">${cls.difficulty}</span></td>
        <td>
          <button class="btn-action btn-delete" onclick="deleteClass(${cls.id})">Delete</button>
        </td>
      </tr>
    `;
  }).join('');
}

function deleteClass(id) {
  if (!confirm('Delete this class from the schedule?')) return;

  var classes = getClasses();
  var updated = classes.filter(function(c) { return c.id !== id; });
  saveClasses(updated);
  renderAdminClasses();
  updateStats();
}

var addClassBtn = document.getElementById('add-class-btn');
if (addClassBtn) {
  addClassBtn.addEventListener('click', function () {

    document.getElementById('add-class-form').reset();
    openModal('add-class-modal');
  });
}

var cancelAddClass = document.getElementById('cancel-add-class');
if (cancelAddClass) {
  cancelAddClass.addEventListener('click', function () {
    document.getElementById('add-class-modal').style.display = 'none';
  });
}

var addClassForm = document.getElementById('add-class-form');
if (addClassForm) {
  addClassForm.addEventListener('submit', function (e) {
    e.preventDefault();

    var name       = document.getElementById('class-name-input').value.trim();
    var trainer    = document.getElementById('class-trainer-input').value.trim();
    var day        = document.getElementById('class-day-input').value;
    var time       = document.getElementById('class-time-input').value;
    var duration   = parseInt(document.getElementById('class-duration-input').value);
    var difficulty = document.getElementById('class-difficulty-input').value;

    if (!name || !trainer || !day || !time || isNaN(duration) || !difficulty) {
      alert('Please fill in all fields.');
      return;
    }

    var classes = getClasses();


    var isDuplicate = classes.some(function (c) {
      return c.trainer.toLowerCase() === trainer.toLowerCase() &&
             c.day.toLowerCase()     === day.toLowerCase()     &&
             c.time                  === time;
    });

    if (isDuplicate) {
      alert('That trainer already has a class on ' + day + ' at ' + time + '.');
      return;
    }


    var maxId = classes.reduce(function (max, c) { return c.id > max ? c.id : max; }, 0);

    classes.push({
      id:         maxId + 1,
      name:       name,
      trainer:    trainer,
      day:        day,
      time:       time,
      duration:   duration,
      difficulty: difficulty
    });

    saveClasses(classes);
    renderAdminClasses();
    updateStats();


    document.getElementById('add-class-modal').style.display = 'none';
  });
}

function renderMessages() {
  var tbody = document.getElementById('messages-table-body');
  if (!tbody) return;

  var messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');

  if (messages.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:24px; opacity:0.6;">No messages yet.</td></tr>';
    return;
  }

  tbody.innerHTML = messages.map(function(msg) {
    var statusClass = msg.read ? 'status-badge expired' : 'status-badge active';
    var statusText  = msg.read ? 'Read' : 'Unread';

    var rowStyle    = msg.read ? '' : 'font-weight: 600;';

    return `
      <tr style="${rowStyle}">
        <td>${msg.name}</td>
        <td>${msg.email}</td>
        <td>${msg.subject}</td>
        <td>${msg.date}</td>
        <td><span class="${statusClass}">${statusText}</span></td>
        <td>
          ${!msg.read
            ? `<button class="btn-action btn-edit" onclick="markMessageRead(${msg.id})">Mark Read</button>`
            : ''}
          <button class="btn-action btn-delete" onclick="deleteMessage(${msg.id})">Delete</button>
        </td>
      </tr>
    `;
  }).join('');
}

function markMessageRead(id) {
  var messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
  messages = messages.map(function(msg) {
    if (msg.id === id) {

      return Object.assign({}, msg, { read: true });

    }
    return msg;
  });
  localStorage.setItem('contactMessages', JSON.stringify(messages));
  renderMessages();
  updateStats();
}

function deleteMessage(id) {
  if (!confirm('Delete this message?')) return;
  var messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');
  messages = messages.filter(function(msg) { return msg.id !== id; });
  localStorage.setItem('contactMessages', JSON.stringify(messages));
  renderMessages();
  updateStats();
}

var navMessages = document.getElementById('nav-messages');
if (navMessages) {
  navMessages.addEventListener('click', function() {

    setTimeout(renderMessages, 50);
  });
}

var navMembers = document.getElementById('nav-members');
if (navMembers) {
  navMembers.addEventListener('click', function() {
    setTimeout(renderMembers, 50);
  });
}

var navClasses = document.getElementById('nav-classes');
if (navClasses) {
  navClasses.addEventListener('click', function() {
    setTimeout(renderAdminClasses, 50);
  });
}

updateStats();
renderMembers();
renderAdminClasses();
renderMessages();
