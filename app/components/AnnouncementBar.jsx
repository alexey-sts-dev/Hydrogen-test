import {useState, useEffect} from 'react';
import {NavLink} from 'react-router';

export function AnnouncementBar() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const announcements = [
    {
      text: 'Free shipping on orders over $50',
      link: '/collections/all',
    },
    {
      text: 'Get 10% off your first order',
      link: '/account/register',
    },
    {
      text: 'New collection is here!',
      link: '/collections/new',
    },
  ];

  useEffect(() => {
    const isHidden = sessionStorage.getItem('hideAnnouncement');
    if (isHidden) setIsVisible(false);

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % announcements.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [announcements.length]);

  const handleClose = (e) => {
    e.preventDefault();
    e.stopPropagation();
    sessionStorage.setItem('hideAnnouncement', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  const activeAnnouncement = announcements[currentSlide];

  return (
    <div className="announcement-bar">
      <NavLink to={activeAnnouncement.link} className="announcement-bar-link">
        <span className="announcement-text">{activeAnnouncement.text}</span>
      </NavLink>
      <button onClick={handleClose} className="announcement-close" aria-label="Close">
        ✕
      </button>

      <style jsx>{`
        .announcement-bar {
          background: #000;
          color: #fff;
          position: relative;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          z-index: 101;
        }
        .announcement-bar-link {
          text-decoration: none;
          color: white;
          font-size: 13px;
          width: 100%;
          text-align: center;
        }
        .announcement-close {
          position: absolute;
          right: 15px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 16px;
          z-index: 10;
        }
        .announcement-text {
          display: block;
          animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}