import { useState } from 'react';
import './ImageGallery.css';

interface ImageGalleryProps {
  images: string[];
  yachtName: string;
}

export const ImageGallery = ({ images, yachtName }: ImageGalleryProps) => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  const mainImage = images[0];
  const thumbnails = images.slice(1, 5);

  if (showAllPhotos) {
    return (
      <div className="photo-modal">
        <div className="photo-modal-header">
          <h2>All Photos</h2>
          <button
            onClick={() => setShowAllPhotos(false)}
            className="close-modal-btn"
          >
            ✕
          </button>
        </div>
        <div className="photo-modal-grid">
          {images.map((img, index) => (
            <img key={index} src={img} alt={`${yachtName} ${index + 1}`} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="image-gallery">
      <div className="gallery-main">
        <img src={mainImage} alt={yachtName} className="main-image" />
      </div>
      <div className="gallery-grid">
        {thumbnails.map((img, index) => (
          <div key={index} className="gallery-thumbnail">
            <img src={img} alt={`${yachtName} ${index + 2}`} />
            {index === 3 && (
              <button
                className="see-all-btn"
                onClick={() => setShowAllPhotos(true)}
              >
                See all Photos
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
