import { useState, useEffect } from 'react';

type SearchBarProps = {
    onSearch: (searchTerm: string) => void;
};

const SearchBar = (props: SearchBarProps) => {
    const [searchValue, setSearchValue] = useState('');
    const { onSearch } = props;

    const searchProperty = () => {
        onSearch(searchValue);
    };

    return (
        <div className="search-bar">
            <input type="text"
                value={searchValue}
                onChange={e => setSearchValue(e.target.value)}
                placeholder="Search by address, city, or zip code"
            />
            <button type="button" onClick={searchProperty}>Search</button>
        </div>
    )
};

export default SearchBar;

