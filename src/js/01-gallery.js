import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const images = [
  {
    preview:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1600&fit=crop",
    description: "Colorful flowers in a field",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&fit=crop",
    description: "Tropical beach with turquoise water",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&fit=crop",
    description: "Mountain peaks under a blue sky",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1600&fit=crop",
    description: "Peaceful lake surrounded by mountains",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&fit=crop",
    description: "Sunlight coming through a green forest",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1600&fit=crop",
    description: "Scenic landscape at sunset",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=1600&fit=crop",
    description: "Ocean waves reaching the shore",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1600&fit=crop",
    description: "Golden sunrise over a misty landscape",
  },
  {
    preview:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop",
    original:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1600&fit=crop",
    description: "Beautiful alpine lake and mountains",
  },
];

const gallery = document.querySelector(".gallery");

const galleryMarkup = images
  .map(
    ({ preview, original, description }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${original}">
          <img
            class="gallery-image"
            src="${preview}"
            alt="${description}"
            loading="lazy"
          />
        </a>
      </li>
    `
  )
  .join("");

gallery.insertAdjacentHTML("beforeend", galleryMarkup);

new SimpleLightbox(".gallery a", {
  captionsData: "alt",
  captionDelay: 250,
  captionPosition: "bottom",
});
