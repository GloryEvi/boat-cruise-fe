import './HostInfo.css';

interface HostInfoProps {
  host: {
    name: string;
    avatar: string;
    joinedDate: string;
    operatorReviews: number;
  };
  rating: number;
}

export const HostInfo = ({ host, rating }: HostInfoProps) => {
  return (
    <div className="host-info">
      <img src={host.avatar} alt={host.name} className="host-avatar" />
      <div className="host-details">
        <h3 className="host-name">Hosted by {host.name}</h3>
        <p className="host-meta">Joined, {host.joinedDate}</p>
        <div className="host-rating">
          <span className="rating-star">⭐</span>
          <span className="rating-text">
            {rating} Rating ({host.operatorReviews} operator reviews)
          </span>
        </div>
      </div>
    </div>
  );
};
