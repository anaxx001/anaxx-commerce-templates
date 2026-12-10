import { Link } from 'react-router-dom';
import { announcement } from '../../config/brand';

export default function AnnouncementBar() {
  if (!announcement.enabled) return null;

  return (
    <div className="announcement-bar" role="status" aria-label="Store announcement">
      <div className="container announcement-bar__inner">
        <span>{announcement.message}</span>
        {announcement.linkLabel && announcement.linkHref && (
          <Link to={announcement.linkHref} className="announcement-bar__link">
            {announcement.linkLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
