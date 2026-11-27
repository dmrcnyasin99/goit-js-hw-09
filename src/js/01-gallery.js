import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const images = [
  {
    preview: "https://cdn.pixabay.com/photo/2019/10/22/18/40/flowers-4560540__480.jpg",
    original: "https://cdn.pixabay.com/photo/2019/10/22/18/40/flowers-4560540_1280.jpg",
    description: "Beautiful Flowers",
  },
  {
    preview: "https://cdn.pixabay.com/photo/2016/11/29/12/54/beach-1867285__480.jpg",
    original: "https://cdn.pixabay.com/photo/2016/11/29/12/54/beach-1867285_1280.jpg",
    description: "Sunny Beach",
  },
  {
    preview: "https://cdn.pixabay.com/photo/2020/02/15/17/25/mountains-4858145__480.jpg",
    original: "https://cdn.pixabay.com/photo/2020/02/15/17/25/mountains-4858145_1280.jpg",
    description: "Snowy Mountains",
  },
];

const galleryContainer = document.querySelector(".gallery");

const galleryMarkup = images
  .map(
    (image) => `
    <li class="gallery-item">
      <a class="gallery-link" href="${image.original}">
        <img
          class="gallery-image"
          src="${image.preview}"
          alt="${image.description}"
        />
      </a>
    </li>`
  )
  .join("");

galleryContainer.insertAdjacentHTML("beforeend", galleryMarkup);

// ✅ Lightbox aktif etme
new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
});
