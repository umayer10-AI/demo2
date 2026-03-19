import React, { use } from 'react';

const A5 = ({f}) => {

    console.log(f)
    const pp = use(f);
    const p = pp.data

    return (
        <div>
            {
                p.map(v => {
                    return (
                        <div>
                            <h1>{v.author}</h1>
                            <h1>{v.height}</h1>
                            <img src={v.download_url} alt="" />
                        </div>
                    )
                })
            }
        </div>
    );
};

export default A5;