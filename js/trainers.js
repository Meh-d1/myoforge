var trainersData = {
  youcef: {
    name:     'Youcef Hamidi',
    photo:    'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
    specialty:'Strength & Powerlifting',
    exp:      '12 years',
    bio:      'Former national powerlifting champion. Youcef has coached over 200 athletes from beginner to competition level. His programming is science-backed and results-driven. He holds certifications from the NSCA and has competed in 14 national events.',
    tags:     ['Powerlifting', 'Olympic Lifting', 'Programming', 'Strength Training'],
    schedule: [
      { day: 'Mon', time: '07:00', class: 'Power Lifting' },
      { day: 'Wed', time: '07:30', class: 'Strength & Conditioning' },
      { day: 'Sat', time: '09:00', class: 'Olympic Lifting' }
    ]
  },
  amira: {
    name:     'Amira Khelil',
    photo:    'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
    specialty:'HIIT & Cardio',
    exp:      '8 years',
    bio:      'Certified HIIT specialist and marathon runner. Amira\'s high-energy classes have helped hundreds of members shed fat and build incredible endurance. She completed the Sahara Marathon twice and holds a Level 3 PT certificate.',
    tags:     ['HIIT', 'Cardio', 'Fat Loss', 'Endurance'],
    schedule: [
      { day: 'Tue', time: '18:00', class: 'HIIT Blast' },
      { day: 'Fri', time: '17:30', class: 'Full Body Burn' },
      { day: 'Sun', time: '16:00', class: 'CrossFit Open' }
    ]
  },
  riad: {
    name:     'Riad Benmansour',
    photo:    'https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=400&q=80',
    specialty:'Combat Sports & MMA',
    exp:      '15 years',
    bio:      'Professional MMA fighter turned coach. Riad brings authentic fight camp training to members of all levels — from total beginners to competitive fighters. He has over 30 professional bouts and now dedicates himself to developing the next generation.',
    tags:     ['Boxing', 'MMA', 'Self-Defense', 'BJJ'],
    schedule: [
      { day: 'Tue', time: '19:00', class: 'Boxing Fundamentals' },
      { day: 'Thu', time: '20:00', class: 'MMA Conditioning' },
      { day: 'Sat', time: '11:00', class: 'Weekend Warriors' }
    ]
  },
  lina: {
    name:     'Lina Cherif',
    photo:    'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&q=80',
    specialty:'Yoga & Wellness',
    exp:      '10 years',
    bio:      'RYT-500 certified yoga instructor with a background in sports physiotherapy. Lina\'s sessions blend mindfulness, mobility, and recovery for total well-being. She has studied in India and brings a deeply authentic practice to MyoForge.',
    tags:     ['Yoga', 'Pilates', 'Recovery', 'Mobility'],
    schedule: [
      { day: 'Mon', time: '09:00', class: 'Morning Yoga' },
      { day: 'Wed', time: '10:00', class: 'Pilates Core' },
      { day: 'Fri', time: '11:00', class: 'Aqua Aerobics' },
      { day: 'Sun', time: '10:00', class: 'Restorative Yoga' }
    ]
  },
  mehdi: {
    name:     'Mehdi Zoubir',
    photo:    'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
    specialty:'Bodybuilding & Physique',
    exp:      '9 years',
    bio:      'IFBB-qualified physique competitor. Mehdi specializes in body recomposition, hypertrophy programming, and contest prep for serious athletes. His diet and training plans are fully personalized and evidence-based.',
    tags:     ['Hypertrophy', 'Nutrition', 'Contest Prep', 'Body Recomposition'],
    schedule: [
      { day: 'Mon', time: '17:00', class: 'Bodybuilding Basics' },
      { day: 'Thu', time: '17:00', class: 'Physique Workshop' }
    ]
  },
  yasmine: {
    name:     'Yasmine Abed',
    photo:    'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400&q=80',
    specialty:'Aqua Fitness & Swimming',
    exp:      '7 years',
    bio:      'Former competitive swimmer and certified aqua aerobics instructor. Yasmine\'s low-impact water classes are perfect for injury recovery and cardio. She holds a national swimming record in the 200m butterfly from her competitive years.',
    tags:     ['Swimming', 'Aqua Aerobics', 'Rehabilitation', 'Low-Impact'],
    schedule: [
      { day: 'Fri', time: '08:00', class: 'Aqua Aerobics' },
      { day: 'Sun', time: '09:00', class: 'Swim Technique' }
    ]
  }
};

var searchInput = document.getElementById('trainer-search');
var trainerCards = document.querySelectorAll('.trainer-card');
var noResults    = document.getElementById('no-results');

if (searchInput) {

  searchInput.addEventListener('input', function() {

    var query = this.value.toLowerCase().trim();

    var visibleCount = 0;

    trainerCards.forEach(function(card) {

      var name      = card.dataset.name.toLowerCase();
      var specialty = card.dataset.specialty.toLowerCase();


      var matches = name.includes(query) || specialty.includes(query);

      if (matches) {
        card.style.display = 'block';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });


    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  });
}

var modalOverlay = document.getElementById('trainer-modal-overlay');
var modalBody    = document.getElementById('modal-body');
var modalClose   = document.getElementById('modal-close');

document.querySelectorAll('.trainer-detail-btn').forEach(function(btn) {
  btn.addEventListener('click', function(e) {
    e.preventDefault();

    var trainerKey = this.dataset.trainer;
    var trainer    = trainersData[trainerKey];

    if (!trainer) return;


    var scheduleRows = trainer.schedule.map(function(session) {
      return `<tr><td>${session.day}</td><td>${session.time}</td><td>${session.class}</td></tr>`;
    }).join('');


    var tagsHtml = trainer.tags.map(function(tag) {
      return `<span class="tag">${tag}</span>`;
    }).join('');


    modalBody.innerHTML = `
      <div class="modal-trainer">
        <div class="modal-trainer-header">
          <img src="${trainer.photo}" alt="${trainer.name}" class="modal-trainer-photo" />
          <div class="modal-trainer-info">
            <h2>${trainer.name}</h2>
            <p class="modal-specialty">${trainer.specialty}</p>
            <p class="modal-exp">⏱ ${trainer.exp} experience</p>
            <div class="trainer-tags">${tagsHtml}</div>
          </div>
        </div>
        <p class="modal-bio">${trainer.bio}</p>
        <h3>Class Schedule</h3>
        <table class="modal-schedule-table">
          <thead>
            <tr><th>Day</th><th>Time</th><th>Class</th></tr>
          </thead>
          <tbody>
            ${scheduleRows}
          </tbody>
        </table>
      </div>
    `;


    openModal();
  });
});

function openModal() {
  modalOverlay.style.display = 'flex';

  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.style.display = 'none';
  document.body.style.overflow = '';
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', function(e) {

    if (e.target === modalOverlay) {
      closeModal();
    }
  });
}

document.addEventListener('keydown', function(e) {

  if (e.key === 'Escape' && modalOverlay && modalOverlay.style.display === 'flex') {
    closeModal();
  }
});
