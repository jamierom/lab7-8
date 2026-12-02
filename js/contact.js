// PART E: CONTACT FORM VALIDATION (contact.html)
// - On submit: preventDefault, check every required field.
// - Show a specific message in the feedback div and add is-invalid.
// - Move focus to the first invalid field.
// - Clear errors as the visitor corrects a field (input event).
// - When valid: show "Thanks, <first name>! ..." in #confirmBox using
//   textContent, remove d-none, and reset the form. No alert().

// Part E: Form validation.
const form = document.querySelector("#contactForm");
const confirmBox = document.querySelector("#confirmBox");

// Mark an invalid control and show its specific feedback message.
function showError(input, message) {
  input.classList.add("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = message;
}

// Remove an old error after the control is corrected.
function clearError(input) {
  input.classList.remove("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Check missing, incorrectly formatted, and too-short values.
function checkField(input) {
  clearError(input);
  if (input.validity.valueMissing) {
    showError(input, input.type === "checkbox" ? "Please tick this box." : "This field is required.");
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
    return false;
  }
  if (input.validity.tooShort) {
    showError(input, `Please write at least ${input.minLength} characters.`);
    return false;
  }
  return true;
}

// Prevent a page refresh, validate, then confirm a successful submission.
form.addEventListener("submit", event => {
  event.preventDefault();
  confirmBox.classList.add("d-none");
  let allGood = true;
  form.querySelectorAll("[required]").forEach(field => {
    if (!checkField(field)) allGood = false;
  });
  if (!allGood) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  const firstName = document.querySelector("#firstName");
  // Use textContent for visitor text, not innerHTML.
  confirmBox.textContent = `Thanks, ${firstName.value}! We will reply soon.`;
  confirmBox.classList.remove("d-none");
  form.reset();
});

// Clear an error as soon as its field is fixed.
form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});

// Checkbox changes fire change, which also clears the consent error.
form.addEventListener("change", event => {
  if (event.target.classList.contains("is-invalid")) {
    checkField(event.target);
  }
});
