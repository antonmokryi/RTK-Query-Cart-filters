import React from 'react';

const SortOptions = ({item}) => {
    return (
        <>
            <option key={item.id}>{item.name}</option>
        </>
    );
};

export default SortOptions;