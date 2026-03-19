import React, { useState } from 'react';
import axios from 'axios'
import A3 from './A3';

const A2 = () => {

    // const click = async () => {
    //     const a = await axios.get("https://jsonplaceholder.typicode.com/users");
    //     console.log(a.data)
    // }

    const [c,setC] = useState([]);

    const click = async () => {
        const a = await axios.get("https://picsum.photos/v2/list");
        const b = a.data;
        setC(c => [...c,...b])
        // console.log(b)
    }

    return (
        <div>
            <button onClick={click} className='btn btn-accent'>Click</button>
            {
                // c.map(v => <A3 key={v.id} {...v}></A3>)
                c.map(v => {
                    return (
                        <div>
                            <h1>{v.author}</h1>
                            <h1>{v.height}</h1>
                            <img src={v.download_url} alt="" />
                            <h1>{v.width}</h1>
                        </div>
                    )
                })
            }
        </div>
    );
};

export default A2;