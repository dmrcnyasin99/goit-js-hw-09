const form = document.querySelector(".feedback-form");
const STORAGE_KEY = "feedback-form-state";

const formData = {
  email: "",
  message: "",
};

function loadFormState() {
  const savedState = localStorage.getItem(STORAGE_KEY);

  if (!savedState) {
    return;
  }

  try {
    const parsedState = JSON.parse(savedState);

    formData.email = parsedState.email ?? "";
    formData.message = parsedState.message ?? "";

    form.elements.email.value = formData.email;
    form.elements.message.value = formData.message;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveFormState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
}

loadFormState();

form.addEventListener("input", event => {
  const { name, value } = event.target;

  if (name !== "email" && name !== "message") {
    return;
  }

  formData[name] = value.trim();
  saveFormState();
});

form.addEventListener("submit", event => {
  event.preventDefault();

  formData.email = form.elements.email.value.trim();
  formData.message = form.elements.message.value.trim();

  if (!formData.email || !formData.message) {
    alert("Lütfen e-posta ve mesaj alanlarını doldurun.");
    return;
  }

  console.log({
    email: formData.email,
    message: formData.message,
  });

  localStorage.removeItem(STORAGE_KEY);
  form.reset();

  formData.email = "";
  formData.message = "";
});
