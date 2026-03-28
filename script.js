let draggedMovie = null;

window.addEventListener("DOMContentLoaded", () => {
  const pool = document.getElementById("movie-list");
  const slots = document.querySelectorAll(".slot");

  // RANDOMIZE POSTERS
  const items = Array.from(pool.children);
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    pool.appendChild(items[j]);
    items.splice(j, 1);
  }

  // DRAG START
  const movies = document.querySelectorAll(".movie");
  movies.forEach(movie => {
    movie.addEventListener("dragstart", e => {
      draggedMovie = movie;
      e.dataTransfer.setData("text/plain", "");

      // slight visual feedback
      setTimeout(() => {
        movie.style.opacity = "0.5";
      }, 0);
    });

    movie.addEventListener("dragend", () => {
      movie.style.opacity = "1";
    });
  });

  // SLOT INTERACTIONS
  slots.forEach(slot => {

    // highlight when dragging over
    slot.addEventListener("dragover", e => {
      e.preventDefault();
      slot.classList.add("drag-over");
    });

    // remove highlight
    slot.addEventListener("dragleave", () => {
      slot.classList.remove("drag-over");
    });

    // DROP behavior
    slot.addEventListener("drop", () => {
      slot.classList.remove("drag-over");

      if (!draggedMovie) return;

      // if slot already has a movie, send it back to pool
      if (slot.children.length > 0) {
        pool.appendChild(slot.children[0]);
        slot.classList.remove("filled");
      }

      // place new movie
      slot.appendChild(draggedMovie);
      slot.classList.add("filled");

      draggedMovie = null;
    });
  });
});


// CHECK ANSWER
function checkAnswer() {
  const slots = document.querySelectorAll(".slot");
  let correct = 0;

  const correctRanks = {
    1: ["1"],
    2: ["2"],
    3: ["3"],
    4: ["4"],
    5: ["5", "6"], 
    6: ["5", "6"]
  };

  slots.forEach((slot, i) => {
    const movie = slot.children[0];
    if (movie && correctRanks[i + 1].includes(movie.dataset.rank)) {
      correct++;
    }
  });

  document.getElementById("result").innerText = `You got ${correct} correct!`;
  document.getElementById("revealButton").style.display = "inline-block";
}


// REVEAL ANSWER
const correctResults = [
  {title:"One Battle After Another",details:"Nominated for <b>Best Picture</b>, <b>Best Director</b>, Best Actor in a Leading Role, <b>Best Actor in a Supporting Role</b>, Best Actress in a Supporting Role, <b>Best Casting</b>, Best Cinematography, <b>Best Editing</b>, Best Music (Original Score), Best Production Design, Best Sound, <b>Best Writing (Adapted Screenplay)</b>"},
  {title:"Sinners",details:"Nominated for Best Picture, <b>Best Actor in a Leading Role</b>, Best Actor in a Supporting Role, Best Actress in a Supporting Role, Best Casting, <b>Best Cinematography</b>, Best Costume Design, Best Director, Best Editing, Best Makeup and Hairstyling, <b>Best Music (Original Score)</b>, Best Music (Original Song), Best Production Design, Best Sound, Best Visual Effects, <b>Best Writing (Original Screenplay)</b>"},
  {title:"Frankenstein",details:"Nominated for Best Actor in a Supporting Role, Best Cinematography, <b>Best Costume Design</b>, <b>Best Makeup and Hairstyling</b>, Best Music (Original Score), Best Picture, <b>Best Production Design</b>, Best Sound, Best Writing (Adapted Screenplay)"},
  {title:"Hamnet",details:"Nominated for <b>Best Actress in a Leading Role</b>, Best Casting, Best Costume Design, Best Director, Best Music (Original Score), Best Picture, Best Production Design, Best Writing (Adapted Screenplay)"},
  {title:"Weapons",details:"Nominated for <b>Best Actress in a Supporting Role</b>"},
  {title:"KPop Demon Hunters",details:"Nominated for <b>Best Animated Feature Film</b>, <b>Best Music (Original Song)</b>"}
];

function revealAnswer() {
  const list = document.getElementById("answerList");
  list.innerHTML = "";

  correctResults.forEach(movie => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${movie.title}</strong>: ${movie.details}`;
    list.appendChild(li);
  });

  document.getElementById("answerSection").style.display = "block";
}