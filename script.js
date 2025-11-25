const data = [
  {
    id: "1",
    title: "Deep earth",
    img: "/images/image-deep-earth.jpg",
  },
  {
    id: "2",
    title: "Night arcade",
    img: "/images/image-night-arcade.jpg",
  },
  {
    id: "3",
    title: "Soccer team VR",
    img: "/images/image-soccer-team.jpg",
  },
  {
    id: "4",
    title: "The grid",
    img: "/images/image-grid.jpg",
  },
  {
    id: "5",
    title: "From up above VR",
    img: "/images/image-from-above.jpg",
  },
  {
    id: "6",
    title: "Pocket borealis",
    img: "/images/image-pocket-borealis.jpg",
  },
  {
    id: "7",
    title: "The curiosity",
    img: "/images/image-curiosity.jpg",
  },
  {
    id: "8",
    title: "Make it fisheye",
    img: "/images/image-fisheye.jpg",
  },
];

const gridSection = document.querySelector(".grid-section");

gridSection.innerHTML = data
  .map(
    item => `
    <div class="grid">
    <img src=${item.img} alt="">
    <h3>${item.title}</h3>
    <div class="over"></div>
    </div>
    `,
  )
  .join("");

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 600) {
    navbar.style.background = "black";
  } else {
    navbar.style.background = "transparent";
  }
});

const open = document.querySelector(".open");
const close = document.querySelector(".close");
const nav = document.querySelector("ul");

  open.classList.add("show")
const handleOpenNav = () => {
  document.body.style.overflow = "hidden";
  nav.classList.add("showNav")
  open.classList.remove("show")
  close.classList.add("show")
};
open.addEventListener("click", handleOpenNav);

const handleCloseNav = () => {
  document.body.style.overflow = "scroll";
   nav.classList.remove("showNav")
  open.classList.add("show")
  close.classList.remove("show")
};
close.addEventListener("click", handleCloseNav);