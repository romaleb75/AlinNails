import './Gallery.css';

const galleryImages = [
  'lashes_01_closeup.jpg',
  'lashes_02_closeup.jpg',
  'lashes_03_closeup.jpg',
  'nails_01_christmas.jpg',
  'nails_02_black_french.jpg',
  'nails_03_red_glitter.jpg',
  'nails_04_nude_glitter.jpg',
  'nails_05_colorful.jpg',
  'nails_06_black_outline.jpg',
  'nails_07_pink_art.jpg',
  'nails_08_pink_glitter.jpg',
  'nails_09_black_silver.jpg',
  'nails_10_blue.jpg',
  'nails_11_white_hearts.jpg',
  'nails_12_sage_green.jpg',
  'nails_13_blue_glitter.jpg',
];

function Gallery() {
  return (
    <div className="gallery-container">
      <div className="gallery-heading">
        <span></span>
        <h3 className="gallery-title">Gallery</h3>
        <span></span>
      </div>
      <div className="gallery-list">
        {galleryImages.map((image, index) => (
          <div className="gallery-card" key={index}>
            <img
              src={`/images/gallery/${image}`}
              alt={`Laska gallery ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
