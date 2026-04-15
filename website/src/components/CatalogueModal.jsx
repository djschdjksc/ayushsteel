import React, { forwardRef, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import './CatalogueModal.css';

// The page component needs to use React.forwardRef for react-pageflip to work
const Page = forwardRef((props, ref) => {
  const isHard = props.number === 1 || props.number === props.totalPages;
  const isEven = props.number % 2 === 0;
  
  return (
    <div className={`demoPage ${isHard ? 'hard-cover' : 'soft-page'} ${isEven ? 'page-left' : 'page-right'}`} ref={ref} data-density={isHard ? "hard" : "soft"}>
      <div className="page-content">
        <img src={props.image} alt={`Catalogue Page ${props.number}`} className="page-image" />
      </div>
    </div>
  );
});

const CatalogueModal = ({ isOpen, onClose, catalogPath = "catalogue", totalPages = 62 }) => {
  const bookRef = useRef();
  const [page, setPage] = useState(0);

  const onPage = (e) => {
    setPage(e.data);
  };

  if (!isOpen) return null;

  // Generate paths for all images dynamically based on folder
  const pages = Array.from({ length: totalPages }, (_, i) => `/${catalogPath}/${i + 1}.png`);

  return (
    <div className="catalogue-modal-overlay">
      <div className="catalogue-modal">
        <button className="close-catalog-btn" onClick={onClose} title="Close Catalogue">
           <i className="fas fa-times"></i>
        </button>
        
        <div className="flipbook-container">
          <HTMLFlipBook 
            width={450} 
            height={635} 
            size="stretch"
            minWidth={315}
            maxWidth={1000}
            minHeight={400}
            maxHeight={1400}
            maxShadowOpacity={0.6}
            showCover={true}
            mobileScrollSupport={true}
            onFlip={onPage}
            className="html-flip-book"
            ref={bookRef}
            flippingTime={1000}
            usePortrait={true}
          >
            {pages.map((img, index) => (
              <Page key={index} image={img} number={index + 1} totalPages={totalPages} />
            ))}
          </HTMLFlipBook>
        </div>

        <div className="flipbook-controls">
          <button onClick={() => bookRef.current.pageFlip().flipPrev()}>
             <i className="fas fa-chevron-left"></i> Prev
          </button>
          <span className="page-info">
             Page {page} - {page + 1} of {totalPages}
          </span>
          <button onClick={() => bookRef.current.pageFlip().flipNext()}>
             Next <i className="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CatalogueModal;
