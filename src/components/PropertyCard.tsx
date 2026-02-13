import type { Property } from '../api/properties';

type PropertyCardProps = {
    property: Property;
    isFavorite?: boolean;
    onToggleFavorite: (id: string) => void;
};

const PropertyCard = (props: PropertyCardProps) => {
    const { property, isFavorite, onToggleFavorite } = props;

    const handleToggleFavorite = () => {
        onToggleFavorite(property.id);
    }

    return (
        <div className="property-card">
            <div className='property-image'>
                <img src={property.imageUrl} alt={property.address} />
            </div>
            <div className='property-details'>
                <h3>{property.address}</h3>
                <p>Price: ${property.price.toLocaleString()}</p>
                <p>Bedrooms: {property.bedrooms}</p>
                <p>Bathrooms: {property.bathrooms}</p>
                <p>Square Feet: {property.sqft}</p>
                <p>Type: {property.type}</p>
            </div>
            <button type="button" onClick={handleToggleFavorite}>
                {isFavorite ? '♥' : '♡'}
            </button>
        </div>
    );
};

export default PropertyCard;
