import { useEffect } from "react";

type FiltersProps = {
    maxPrice: number;
    onFilter: (type: string, value?: string) => void;
};

const Filters = (props: FiltersProps) => {
    const { onFilter, maxPrice } = props;

    const onChangePrice = (e: React.ChangeEvent<HTMLInputElement>) => {
         onFilter('price', e.target.value);
    };

    return (
        <div id="filters">
            <h3>Filters</h3>
            <div className="filter-group">
                <label htmlFor="type">Property Type:</label>
                <select
                    id="type"
                    onChange={(e) => onFilter('type', e.target.value)}
                >
                    <option value="">All</option>
                    <option value="house">House</option>
                    <option value="condo">Condo</option>
                    <option value="apartment">Apartment</option>
                </select>
            </div>
            <div className="filter-group">
                <label htmlFor="price">Max Price:</label>
                <input
                    type="range"
                    id="price"
                    min="0"
                    max={maxPrice}
                    onChange={onChangePrice}
                />
            </div>
        </div>
    );
};

export default Filters;
