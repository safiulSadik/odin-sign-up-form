const body = document.body;

/// The main two part of the page
1;
const firstArticle = document.createElement("article");
const secondArticle = document.createElement("article");

firstArticle.classList.add("first-article");
secondArticle.classList.add("second-article");

body.append(firstArticle);
body.append(secondArticle);

/// The title and FOOTER on the IMAGE section

const title = document.createElement("h1");
const footer = document.createElement("footer");

title.textContent = "CHAGOL";
footer.innerHTML = `
<p>
Photo by
<a href="https://unsplash.com/@natalienpngoc">Ngoc Nguyen Phuong</a>
on
<a href="https://unsplash.com">Unsplash</a>
</p>
`;

firstArticle.append(title);
firstArticle.appendChild(footer);

/// FIRST SECTION of 2nd Article

const sectionOne = document.createElement("section");
sectionOne.classList.add("first-section");
const firstHeading = document.createElement("h2");
const secondHeading = document.createElement("h2");

firstHeading.textContent =
"This is not real online service! You know you need something like this in you life to help you realize your deepest dream. Sign up now to get started.";

secondHeading.textContent = "You know you want to.";

sectionOne.append(firstHeading);
sectionOne.append(secondHeading);

/// SECOND SECTION of the 2nd Article

const sectionTwo = document.createElement("section");
sectionTwo.classList.add("second-section");
const form = document.createElement("form");

const divSecondSection = document.createElement("div");
divSecondSection.innerHTML = `<h2>Let's do this!</h2>`;

const labelFirstName = document.createElement("label");
const inputFirstName = document.createElement("input");

labelFirstName.textContent = "First Name";
labelFirstName.htmlFor = "firstName";

inputFirstName.name = "firstName";
inputFirstName.type = "text";
inputFirstName.id = "firstName";
inputFirstName.required = "true";
inputFirstName.minLength = 2;

const labelLastName = document.createElement("label");
const inputLastName = document.createElement("input");

labelLastName.textContent = "Last Name";
labelLastName.htmlFor = "lastName";

inputLastName.name = "lastName";
inputLastName.type = "text";
inputLastName.id = "lastName";
inputLastName.minLength = 1;

const labelEmail = document.createElement("label");
const inputEmail = document.createElement("input");

labelEmail.textContent = "Email";
labelEmail.htmlFor = "email";

inputEmail.name = "email";
inputEmail.type = "email";
inputEmail.id = "email";
inputEmail.required = "true";

const labelPhone = document.createElement("label");
const inputPhone = document.createElement("input");

labelPhone.textContent = "Phone Number";
labelPhone.htmlFor = "phone";

inputPhone.name = "phone";
inputPhone.type = "tell";
inputPhone.id = "phone";
inputPhone.required = "true";
inputPhone.pattern = "[0-9]{11}";

const labelPassword = document.createElement("label");
const inputPassword = document.createElement("input");

labelPassword.textContent = "Password";
labelPassword.htmlFor = "password";

inputPassword.name = "password";
inputPassword.type = "password";
inputPassword.id = "password";
inputPassword.required = "true";
inputPassword.minLength = 8;

const labelConfPassword = document.createElement("label");
const inputConfPassword = document.createElement("input");

labelConfPassword.textContent = "Confirm Password";
labelConfPassword.htmlFor = "confPassword";

inputConfPassword.name = "confPassword";
inputConfPassword.type = "password";
inputConfPassword.id = "confPassword";
inputConfPassword.required = "true";
inputConfPassword.minLength = 8;

/// For styling the inputs
const divFirsName = document.createElement("div");
const divLastName = document.createElement("div");
const divEmail = document.createElement("div");
const divPhone = document.createElement("div");
const divPassword = document.createElement("div");
const divConfPassword = document.createElement("div");

divFirsName.classList.add("fields");
divLastName.classList.add("fields");
divEmail.classList.add("fields");
divPhone.classList.add("fields");
divPassword.classList.add("fields");
divConfPassword.classList.add("fields");

divFirsName.append(labelFirstName);
divFirsName.append(inputFirstName);
divLastName.append(labelLastName);
divLastName.append(inputLastName);
divEmail.append(labelEmail);
divEmail.append(inputEmail);
divPhone.append(labelPhone);
divPhone.append(inputPhone);
divPassword.append(labelPassword);
divPassword.append(inputPassword);
divConfPassword.append(labelConfPassword);
divConfPassword.append(inputConfPassword);

form.append(divFirsName);
form.append(divLastName);
form.append(divEmail);
form.append(divPhone);
form.append(divPassword);
form.append(divConfPassword);

sectionTwo.append(divSecondSection)
sectionTwo.append(form);

/// THIRD SECTION on the 2nd Article

const sectionThree = document.createElement("section");
sectionThree.classList.add("third-section");

const accountButton = document.createElement("button");
accountButton.textContent = "Create Account";

const divThirdSection = document.createElement("div");

divThirdSection.innerHTML = `
<p>Already have an account? <a href="#">Log in</a></p>
`;

sectionThree.append(accountButton);
sectionThree.append(divThirdSection);


secondArticle.append(sectionOne);
secondArticle.append(sectionTwo);
secondArticle.append(sectionThree);
