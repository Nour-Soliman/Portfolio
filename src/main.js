"use strict";

//Opening or closing side bar

const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
};

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

sidebarBtn.addEventListener("click", function () {
  elementToggleFunc(sidebar);
});

//Activating Modal-testimonial

const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
};

for (let i = 0; i < testimonialsItem.length; i++) {
  testimonialsItem[i].addEventListener("click", function () {
    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector(
      "[data-testimonials-title]"
    ).innerHTML;
    modalText.innerHTML = this.querySelector(
      "[data-testimonials-text]"
    ).innerHTML;

    testimonialsModalFunc();
  });
}

//Activating close button in modal-testimonial

modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);

//Activating Filter Select and filtering options

const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () {
  elementToggleFunc(this);
});

for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

const filterItems = [...document.querySelectorAll("[data-filter-item]")];

// const filterFunc = function (selectedValue) {
//   console.log(selectedValue);
//   console.log(filterItems.map((item) => item.dataset.category)); //console.log(filterItems.dataset.category);
//   for (let i = 0; i < filterItems.length; i++) {
//     if (selectedValue == "all") {
//       filterItems[i].classList.add("active");
//     }
//     //  else if (selectedValue == filterItems[i].dataset.category) {
//     else if (filterItems[i].dataset.category.includes(selectedValue)) {
//       filterItems[i].classList.add("active");
//     } else {
//       filterItems[i].classList.remove("active");
//     }
//   }
// };
const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    const categories = filterItems[i].dataset.category.toLowerCase();
    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (categories.includes(selectedValue)) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
};


//Enabling filter button for larger screens

let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

// Enabling Contact Form

const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
}

// Enabling Page Navigation

const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    for (let i = 0; i < pages.length; i++) {
      if (this.textContent.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }
  });
}

// const toggleBtn = document.querySelector(".toggle-btn");
// toggleBtn.addEventListener("click", function () {
//   const html = document.querySelector("html");
//   // dark mode
//   html.classList.toggle("light");
//   // light
// });
const toggleBtn = document.querySelector(".toggle-btn");

const html = document.querySelector("html");
html.setAttribute(
  "data-theme",
  JSON.parse(localStorage.getItem("pageMode")) || "dark"
);
const isDark = html.getAttribute("data-theme") === "dark";
toggleBtn.checked = !isDark;
const icons = document.querySelectorAll("lord-icon");
icons.forEach((icon) => {
  if (document.documentElement.getAttribute("data-theme") === "light") {
    icon.colors = "primary:#b9ff20,secondary:#a1d62f";
  } else {
    icon.colors = "primary:#ffdb70,secondary:#ffdb70";
  }
});
// const img = document.querySelector(".service-icon-box img");
// img.style.filter = "";
// console.log(img);
toggleBtn.addEventListener("click", function () {
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  const pageMode = html.getAttribute("data-theme");
  console.log(pageMode);
  localStorage.setItem("pageMode", JSON.stringify(pageMode));
  icons.forEach((icon) => {
    if (pageMode === "light") {
      icon.colors = "primary:#b9ff20,secondary:#a1d62f";
    } else {
      icon.colors = "primary:#ffdb70,secondary:#ffdb70";
    }
  });
});

// navigationLinks.forEach((link) => {
//   link.addEventListener("click", function () {
//     pages.forEach((page) => {
//       if (link.textContent.toLowerCase() == page.dataset.page) {
//         page.classList.add("active");
//         link.classList.add("active");
//         window.scrollTo(0, 0);
//       } else {
//         page.classList.remove("active");
//         link.classList.remove("active");
//       }
//     });
//   });
// });

//////

/////// UNDER DEVELOPMENT ///////
// const projectListEl = document.querySelector(".project-list");
// projectListEl.innerHTML = "";
// const projects = [
//   {
//     name: "Forkify",
//     image: "src/images/Projects/forkify.png",
//     category: ["all", "web"],
//     live: "https://forkify-phi.vercel.app/",
//     source: "https://github.com/MohamedElfawi/Forkify",
//     description:
//       "A web application that helps you find recipes and cook delicious meals. It allows you to search for recipes by name, ingredient, or cuisine, and displays detailed information about each recipe, including the ingredients, cooking instructions, and nutritional information. You can also save your favorite recipes and share them with others. Forkify is a great tool for anyone who loves cooking and wants to learn new recipes.",
//   },
// ];

// projects.forEach((project) => {
//   let markup;
//   markup = `
//      <li
//                 class="project-item active"
//                 data-filter-item
//                 data-category="${project.category.join(" ")}"
//               >
//                 <a target="_blank" href="${project.live}">
//                   <figure class="project-img">
//                     <div class="project-item-icon-box">
//                       <ion-icon name="eye-outline"></ion-icon>
//                     </div>

//                     <img
//                       src="${project.image}"
//                       alt="Cortexa Landing Page"
//                       loading="lazy"
//                     />
//                   </figure>

//                   <h3 class="project-title">${project.name}</h3>
//                   <p class="project-category">${project.category.join(
//                     " | "
//                   )}</p>
//                 </a>
//               </li>
//   `;
//   projectListEl.insertAdjacentHTML("beforeend", markup);
// });