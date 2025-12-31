// Example: Toggle highlighting when clicking a slot
document.querySelectorAll('.slot').forEach(slot => {
  slot.addEventListener('click', () => {
    slot.classList.toggle('highlight');
  });
});

// Optional: Save timetable to localStorage
function saveTimetable() {
  alert("Timetable saved! (In a real app, this would store data.)");
}