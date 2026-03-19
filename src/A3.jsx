import React from 'react';

const A3 = ({author,download_url,height,url,width}) => {
    return (
        <div>
            <h1>{author}</h1>
            <img className='w-25' src={download_url} alt="" />
            <img className='w-25' src={url} alt="" />
            <h1>{height}</h1>
            <h1>{width}</h1>

        </div>
    );
};

export default A3;