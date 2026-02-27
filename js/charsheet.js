/* Character Sheet Modal — Savage Worlds / Deadlands */
(function () {
  var DIE_TYPES = ['d4', 'd6', 'd8', 'd10', 'd12'];
  var TRAITS = ['Agility', 'Smarts', 'Spirit', 'Strength', 'Vigor'];

  var DEFAULTS = {
    silas: {
      traits: { Agility: 'd8', Smarts: 'd6', Spirit: 'd6', Strength: 'd6', Vigor: 'd8' },
      derived: { Pace: 6, Parry: 6, Toughness: 6, Grit: 3 },
      wounds: 0, fatigue: 0, powerPoints: 0,
      skills: [
        { name: 'Shooting', die: 'd10' }, { name: 'Fighting', die: 'd8' },
        { name: 'Notice', die: 'd6' }, { name: 'Intimidation', die: 'd6' },
        { name: 'Riding', die: 'd6' }, { name: 'Survival', die: 'd6' }
      ],
      edges: 'Quick Draw, Marksman, True Grit',
      hindrances: 'Haunted, Loyal, Stubborn',
      gear: 'Matched pair of Colt Peacemakers, Ranger badge (kept hidden), Winchester rifle, duster coat',
      notes: ''
    },
    bella: {
      traits: { Agility: 'd4', Smarts: 'd12', Spirit: 'd6', Strength: 'd4', Vigor: 'd6' },
      derived: { Pace: 6, Parry: 4, Toughness: 5, Grit: 2 },
      wounds: 0, fatigue: 0, powerPoints: 15,
      skills: [
        { name: 'Science', die: 'd12' }, { name: 'Healing', die: 'd10' },
        { name: 'Repair', die: 'd8' }, { name: 'Notice', die: 'd8' },
        { name: 'Weird Science', die: 'd10' }, { name: 'Shooting', die: 'd4' }
      ],
      edges: 'McGyver, Healer, New Science',
      hindrances: 'Curious, Arrogant, Outsider',
      gear: '"The Mercy" (ghost rock cauterizer), medical bag, journal of equations, derringer',
      notes: ''
    },
    josiah: {
      traits: { Agility: 'd6', Smarts: 'd6', Spirit: 'd10', Strength: 'd8', Vigor: 'd8' },
      derived: { Pace: 6, Parry: 5, Toughness: 6, Grit: 3 },
      wounds: 0, fatigue: 0, powerPoints: 10,
      skills: [
        { name: 'Faith', die: 'd10' }, { name: 'Fighting', die: 'd6' },
        { name: 'Shooting', die: 'd6' }, { name: 'Persuasion', die: 'd8' },
        { name: 'Notice', die: 'd6' }, { name: 'Intimidation', die: 'd8' }
      ],
      edges: 'Blessed, Command, Brave',
      hindrances: 'Vow (protect the innocent), Wanted (minor), Doubting',
      gear: '"Ecclesiastes" (sawed-off shotgun), worn Bible, silver cross',
      notes: ''
    },
    magpie: {
      traits: { Agility: 'd8', Smarts: 'd8', Spirit: 'd8', Strength: 'd4', Vigor: 'd6' },
      derived: { Pace: 6, Parry: 5, Toughness: 5, Grit: 2 },
      wounds: 0, fatigue: 0, powerPoints: 15,
      skills: [
        { name: 'Hexslinging', die: 'd10' }, { name: 'Gambling', die: 'd10' },
        { name: 'Stealth', die: 'd8' }, { name: 'Notice', die: 'd8' },
        { name: 'Taunt', die: 'd6' }, { name: 'Shooting', die: 'd6' }
      ],
      edges: 'Hexslinging, Luck, Quick',
      hindrances: 'Habit (gambling), Enemy (Kang Triad), Nightmares',
      gear: 'Enchanted deck of cards, derringer (concealed), jade pendant',
      notes: ''
    },
    coyote: {
      traits: { Agility: 'd6', Smarts: 'd8', Spirit: 'd10', Strength: 'd6', Vigor: 'd6' },
      derived: { Pace: 6, Parry: 6, Toughness: 5, Grit: 3 },
      wounds: 0, fatigue: 0, powerPoints: 15,
      skills: [
        { name: 'Tribal Medicine', die: 'd10' }, { name: 'Survival', die: 'd10' },
        { name: 'Tracking', die: 'd8' }, { name: 'Fighting', die: 'd8' },
        { name: 'Notice', die: 'd10' }, { name: 'Stealth', die: 'd6' }
      ],
      edges: 'Spirit Warrior, Danger Sense, Woodsman',
      hindrances: 'Outsider, Enigmatic, Old Ways Oath',
      gear: 'Medicine pouch, tomahawk, spirit fetishes',
      notes: ''
    },
    lucky: {
      traits: { Agility: 'd6', Smarts: 'd8', Spirit: 'd8', Strength: 'd4', Vigor: 'd6' },
      derived: { Pace: 6, Parry: 4, Toughness: 5, Grit: 2 },
      wounds: 0, fatigue: 0, powerPoints: 0,
      skills: [
        { name: 'Persuasion', die: 'd10' }, { name: 'Streetwise', die: 'd10' },
        { name: 'Notice', die: 'd8' }, { name: 'Gambling', die: 'd8' },
        { name: 'Shooting', die: 'd4' }, { name: 'Intimidation', die: 'd6' }
      ],
      edges: 'Charismatic, Connections, Strong Willed',
      hindrances: 'Vengeful, Wanted (Bayou Vermilion), Greedy (minor)',
      gear: 'Pocket pistol, account ledger, extensive wardrobe',
      notes: ''
    }
  };

  // Build a die-type <select>
  function dieSelect(selected) {
    var s = '<select class="die-select">';
    DIE_TYPES.forEach(function (d) {
      s += '<option' + (d === selected ? ' selected' : '') + '>' + d + '</option>';
    });
    return s + '</select>';
  }

  function buildSheet(id, data) {
    var h = '<div class="sheet-header"><h2>' + document.querySelector('#' + id + ' h3').textContent + '</h2>';
    h += '<button class="sheet-close" aria-label="Close">&times;</button></div>';

    // Traits
    h += '<div class="sheet-section"><h3>Traits</h3><div class="sheet-traits">';
    TRAITS.forEach(function (t) {
      h += '<label>' + t + ' ' + dieSelect(data.traits[t]) + '</label>';
    });
    h += '</div></div>';

    // Derived Stats
    h += '<div class="sheet-section"><h3>Derived Stats</h3><div class="sheet-derived">';
    ['Pace', 'Parry', 'Toughness', 'Grit'].forEach(function (s) {
      h += '<label>' + s + ' <input type="number" class="derived-input" data-field="' + s + '" value="' + data.derived[s] + '"></label>';
    });
    h += '</div></div>';

    // Condition
    h += '<div class="sheet-section"><h3>Condition</h3><div class="sheet-condition">';
    h += '<label>Wounds (0-4) <input type="number" min="0" max="4" class="cond-input" data-field="wounds" value="' + data.wounds + '"></label>';
    h += '<label>Fatigue (0-3) <input type="number" min="0" max="3" class="cond-input" data-field="fatigue" value="' + data.fatigue + '"></label>';
    h += '<label>Power Points <input type="number" min="0" class="cond-input" data-field="powerPoints" value="' + data.powerPoints + '"></label>';
    h += '</div></div>';

    // Skills
    h += '<div class="sheet-section"><h3>Skills</h3><div class="sheet-skills" id="skills-' + id + '">';
    data.skills.forEach(function (sk, i) {
      h += '<div class="skill-row"><input type="text" class="skill-name" value="' + sk.name + '" placeholder="Skill name"> ' + dieSelect(sk.die) + ' <button class="skill-remove" data-idx="' + i + '">&times;</button></div>';
    });
    h += '</div><button class="btn-add-skill" data-char="' + id + '">+ Add Skill</button></div>';

    // Text areas
    h += '<div class="sheet-section"><h3>Edges</h3><textarea class="sheet-textarea" data-field="edges">' + data.edges + '</textarea></div>';
    h += '<div class="sheet-section"><h3>Hindrances</h3><textarea class="sheet-textarea" data-field="hindrances">' + data.hindrances + '</textarea></div>';
    h += '<div class="sheet-section"><h3>Gear</h3><textarea class="sheet-textarea" data-field="gear">' + data.gear + '</textarea></div>';
    h += '<div class="sheet-section"><h3>Sheet Notes</h3><textarea class="sheet-textarea" data-field="notes">' + data.notes + '</textarea></div>';

    return h;
  }

  function loadData(id) {
    var saved = localStorage.getItem('botb-sheet-' + id);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fall through */ }
    }
    return JSON.parse(JSON.stringify(DEFAULTS[id]));
  }

  function saveData(id, modal) {
    var data = { traits: {}, derived: {}, skills: [], wounds: 0, fatigue: 0, powerPoints: 0 };

    // Traits
    var traitSelects = modal.querySelectorAll('.sheet-traits select');
    TRAITS.forEach(function (t, i) { data.traits[t] = traitSelects[i].value; });

    // Derived
    modal.querySelectorAll('.derived-input').forEach(function (inp) {
      data.derived[inp.dataset.field] = parseInt(inp.value, 10) || 0;
    });

    // Condition
    modal.querySelectorAll('.cond-input').forEach(function (inp) {
      data[inp.dataset.field] = parseInt(inp.value, 10) || 0;
    });

    // Skills
    modal.querySelectorAll('.skill-row').forEach(function (row) {
      var name = row.querySelector('.skill-name').value;
      var die = row.querySelector('.die-select').value;
      if (name) data.skills.push({ name: name, die: die });
    });

    // Text areas
    modal.querySelectorAll('.sheet-textarea').forEach(function (ta) {
      data[ta.dataset.field] = ta.value;
    });

    localStorage.setItem('botb-sheet-' + id, JSON.stringify(data));
  }

  // Create the modal overlay (singleton)
  var overlay = document.createElement('div');
  overlay.className = 'sheet-overlay';
  overlay.innerHTML = '<div class="sheet-modal"></div>';
  document.body.appendChild(overlay);
  var modal = overlay.querySelector('.sheet-modal');
  var currentId = null;

  function openSheet(id) {
    currentId = id;
    var data = loadData(id);
    modal.innerHTML = buildSheet(id, data);
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeSheet() {
    if (currentId) saveData(currentId, modal);
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    currentId = null;
  }

  // Delegate events
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeSheet();
    if (e.target.classList.contains('sheet-close')) closeSheet();
    if (e.target.classList.contains('skill-remove')) {
      e.target.closest('.skill-row').remove();
    }
    if (e.target.classList.contains('btn-add-skill')) {
      var charId = e.target.dataset.char;
      var container = document.getElementById('skills-' + charId);
      var row = document.createElement('div');
      row.className = 'skill-row';
      row.innerHTML = '<input type="text" class="skill-name" placeholder="Skill name"> ' + dieSelect('d4') + ' <button class="skill-remove">&times;</button>';
      container.appendChild(row);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeSheet();
  });

  // Auto-save on any change inside the modal
  modal.addEventListener('change', function () {
    if (currentId) saveData(currentId, modal);
  });
  modal.addEventListener('input', function () {
    if (currentId) saveData(currentId, modal);
  });

  // Attach open buttons
  document.querySelectorAll('.btn-view-sheet').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openSheet(btn.closest('.character-card').id);
    });
  });
})();
