var classesData = [
  { name: 'Power Lifting',          trainer: 'Youcef Hamidi',    day: 'Mon', time: '07:00', duration: 60,  difficulty: 'Advanced'     },
  { name: 'Morning Yoga',           trainer: 'Lina Cherif',      day: 'Mon', time: '09:00', duration: 50,  difficulty: 'Beginner'     },
  { name: 'HIIT Blast',             trainer: 'Amira Khelil',     day: 'Tue', time: '18:00', duration: 45,  difficulty: 'Intermediate' },
  { name: 'Boxing Fundamentals',    trainer: 'Riad Benmansour',  day: 'Tue', time: '19:00', duration: 60,  difficulty: 'Beginner'     },
  { name: 'Strength & Conditioning',trainer: 'Youcef Hamidi',    day: 'Wed', time: '07:30', duration: 75,  difficulty: 'Advanced'     },
  { name: 'Pilates Core',           trainer: 'Lina Cherif',      day: 'Wed', time: '10:00', duration: 50,  difficulty: 'Intermediate' },
  { name: 'Spin Cycle',             trainer: 'Amira Khelil',     day: 'Thu', time: '06:30', duration: 45,  difficulty: 'Intermediate' },
  { name: 'MMA Conditioning',       trainer: 'Riad Benmansour',  day: 'Thu', time: '20:00', duration: 90,  difficulty: 'Advanced'     },
  { name: 'Aqua Aerobics',          trainer: 'Lina Cherif',      day: 'Fri', time: '11:00', duration: 45,  difficulty: 'Beginner'     },
  { name: 'Full Body Burn',         trainer: 'Amira Khelil',     day: 'Fri', time: '17:30', duration: 60,  difficulty: 'Intermediate' },
  { name: 'Olympic Lifting',        trainer: 'Youcef Hamidi',    day: 'Sat', time: '09:00', duration: 90,  difficulty: 'Advanced'     },
  { name: 'Weekend Warriors',       trainer: 'Riad Benmansour',  day: 'Sat', time: '11:00', duration: 60,  difficulty: 'Beginner'     },
  { name: 'Restorative Yoga',       trainer: 'Lina Cherif',      day: 'Sun', time: '10:00', duration: 60,  difficulty: 'Beginner'     },
  { name: 'CrossFit Open',          trainer: 'Amira Khelil',     day: 'Sun', time: '16:00', duration: 75,  difficulty: 'Advanced'     }
];

var activeTrainer   = '';
var activeDay       = '';
var activeDiff      = '';
var activeSortCol   = '';
var activeSortDir   = 'asc';

function renderClasses() {

  var filtered = classesData.filter(function(cls) {

    var trainerMatch = !activeTrainer || cls.trainer === activeTrainer;
    var dayMatch     = !activeDay     || cls.day     === activeDay;
    var diffMatch    = !activeDiff    || cls.difficulty === activeDiff;


    return trainerMatch && dayMatch && diffMatch;
  });


  if (activeSortCol) {
    filtered.sort(function(a, b) {
      var valA = a[activeSortCol];
      var valB = b[activeSortCol];

      var result;
      if (typeof valA === 'number') {

        result = valA - valB;
      } else {

        result = valA.localeCompare(valB);
      }


      return activeSortDir === 'asc' ? result : -result;
    });
  }


  var tbody = document.getElementById('classes-tbody');

  if (filtered.length === 0) {

    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 32px; opacity:0.6;">No classes match your filters.</td></tr>';
    return;
  }


  var rows = filtered.map(function(cls) {

    var diffClass = 'badge-' + cls.difficulty.toLowerCase();


    return `
      <tr>
        <td>${cls.name}</td>
        <td>${cls.trainer}</td>
        <td>${cls.day}</td>
        <td>${cls.time}</td>
        <td>${cls.duration} min</td>
        <td><span class="badge ${diffClass}">${cls.difficulty}</span></td>
        <td><a href="#" class="table-link">View →</a></td>
      </tr>
    `;
  });


  tbody.innerHTML = rows.join('');
}

var trainerSelect = document.getElementById('filter-trainer');
if (trainerSelect) {
  trainerSelect.addEventListener('change', function() {

    activeTrainer = this.value;
    renderClasses();
  });
}

var dayButtons = document.querySelectorAll('#filter-day .filter-btn');
dayButtons.forEach(function(btn) {
  btn.addEventListener('click', function() {

    dayButtons.forEach(function(b) { b.classList.remove('active'); });

    this.classList.add('active');

    activeDay = this.dataset.day;
    renderClasses();
  });
});

var diffButtons = document.querySelectorAll('#filter-diff .filter-btn');
diffButtons.forEach(function(btn) {
  btn.addEventListener('click', function() {
    diffButtons.forEach(function(b) { b.classList.remove('active'); });
    this.classList.add('active');
    activeDiff = this.dataset.diff;
    renderClasses();
  });
});

var sortableHeaders = document.querySelectorAll('.sortable');
sortableHeaders.forEach(function(th) {
  th.addEventListener('click', function() {
    var col = this.dataset.col;

    if (activeSortCol === col) {

      activeSortDir = activeSortDir === 'asc' ? 'desc' : 'asc';
    } else {

      activeSortCol = col;
      activeSortDir = 'asc';
    }


    sortableHeaders.forEach(function(h) {
      var icon = h.querySelector('.sort-icon');
      if (icon) {
        if (h.dataset.col === activeSortCol) {
          icon.textContent = activeSortDir === 'asc' ? '▲' : '▼';
        } else {
          icon.textContent = '↕';
        }
      }
    });

    renderClasses();
  });
});

renderClasses();
