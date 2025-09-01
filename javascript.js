const offcanvasEl = document.getElementById("offcanvasExample");
const menuIcon = document.getElementById("menuIcon");

offcanvasEl.addEventListener("shown.bs.offcanvas", () => {
  menuIcon.textContent = "✖"; // icon when open
});

offcanvasEl.addEventListener("hidden.bs.offcanvas", () => {
  menuIcon.textContent = "☰"; // icon when closed
});

const offcanvasElement = document.getElementById('offcanvasExample');
const myOffcanvas = new bootstrap.Offcanvas(offcanvasElement, {
  backdrop: false
});
myOffcanvas.show();


  const infoItems1 = [
    { label: "Birthday", value: "1 May 1995" },
    { label: "Phone", value: "+91 9876543210" },
    { label: "Email", value: "example@gmail.com" },
    { label: "City", value: "Mumbai, India" }
  ];

  const infoItems2 = [
    { label: "Age", value: "23" },
    { label: "Degree", value: "Master" },
    { label: "Website", value: "www.example.com" },
    { label: "Freelance", value: "Available" }
  ];

  const ul1 = document.getElementById("infoList1");
  const ul2 = document.getElementById("infoList2");

  ul1.innerHTML = infoItems1.map(item => `
    <li>
      <i class="bi bi-chevron-right"></i>
      <strong>${item.label}:</strong>
      <span>${item.value}</span>
    </li>
  `).join('');

  ul2.innerHTML = infoItems2.map(item => `
    <li>
      <i class="bi bi-chevron-right"></i>
      <strong>${item.label}:</strong>
      <span>${item.value}</span>
    </li>
  `).join('');

  const counters = document.querySelectorAll('.count');
  let counted = false;

  const animateCount = (el) => {
    const target = +el.getAttribute('data-target');
    const speed = 200; // lower = faster
    const increment = target / speed;

    const updateCount = () => {
      const current = +el.innerText;
      if (current < target) {
        el.innerText = Math.ceil(current + increment);
        requestAnimationFrame(updateCount);
      } else {
        el.innerText = target;
      }
    };

    updateCount();
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counters.forEach(counter => animateCount(counter));
        counted = true;
        observer.disconnect(); // Run only once
      }
    });
  }, {
    threshold: 0.5,
  });

  const section = document.querySelector('.counters');
  observer.observe(section);


//   const filterButtons = document.querySelectorAll(".filter-buttons li");
//   const products = document.querySelectorAll(".product-item");

//   console.log(filterButtons);
  

//   filterButtons.forEach(button => {
//     button.addEventListener("click", () => {
//       // Remove active class from all
//       filterButtons.forEach(btn => btn.classList.remove("active"));
//       button.classList.add("active");

//       const filter = button.getAttribute("data-filter");

//       products.forEach(product => {
       
        
//         const category = product.getAttribute("data-category");
//         if (filter === "all" || category === filter) {
//           product.style.display = "block";
//         } else {
//           product.style.display = "none";
//         }
//       });
//     });
//   });


document.addEventListener("DOMContentLoaded", function () {
  const iso = new Isotope('.product-grid', {
      itemSelector: '.product-item',
      transitionDuration: '0.5s'
  });

  const filterButtons = document.querySelectorAll(".filter-buttons li");

  filterButtons.forEach(button => {
      button.addEventListener("click", () => {
          document.querySelector(".filter-buttons .active").classList.remove("active");
          button.classList.add("active");

          const filterValue = button.getAttribute("data-filter");
          iso.arrange({ filter: filterValue === "all" ? "*" : `[data-category="${filterValue}"]` });
      });
  });


});


  const lightbox = GLightbox({
    selector: '.glightbox'
  });


  const swiper = new Swiper(".mySwiper", {
    loop: true,
    speed: 800,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      576: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 30,
      }
    }
  });


  document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll(".scroll-trigger");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.2 });

    elements.forEach(element => observer.observe(element));
});


document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              let id = entry.target.id;
              navLinks.forEach(link => {
                  link.classList.remove("active");
                  if (link.getAttribute("href") === `#${id}`) {
                      link.classList.add("active");
                  }
              });
          }
      });
  }, { threshold: 0.6 }); // Trigger when 60% of the section is visible

  sections.forEach(section => observer.observe(section));
});


window.addEventListener("scroll", function () {
  let scrollPosition = window.scrollY;

  document.querySelectorAll("section").forEach(section => {
      let id = section.getAttribute("id");
      let offset = section.offsetTop - 100; // Adjust based on navbar height
      let height = section.offsetHeight;

      if (scrollPosition >= offset && scrollPosition < offset + height) {
          document.querySelectorAll("nav a").forEach(link => {
              link.classList.remove("active");
              if (link.getAttribute("href") === `#${id}`) {
                  link.classList.add("active");
              }
          });
      }
  });
});



window.addEventListener("load", function () {
  setTimeout(() => {
      document.getElementById("preloader").style.display = "none";
     
  }, 1000); // Optional delay for smooth transition
});
