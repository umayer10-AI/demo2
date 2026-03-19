import axios from 'axios';
import React, { useEffect, useState } from 'react';

const A6 = () => {

    const [c,setC] = useState([]);
    const [l,setL] = useState(true);

    useEffect(() => {
        const a = async() => {
            try{
                const b = await axios.get("https://picsum.photos/v2/list");
                setC(b.data)
            }
            catch(error){
                console.log(error)
            }
            finally{
                setL(false)
            }
        }
        a();
    },[])

    if(l) return <h1 className='text-4xl text-center'>Loading....</h1>

    return (
        <div>
            {
                c.map(v => {
                    return <div key={v.id}>
                        <p>{v.author}</p>
                        <img src={v.download_url} alt="" />
                        <p>{v.height}</p>
                        <p>{v.width}</p>
                    </div>
                })
            }
        </div>
    );
};

export default A6;