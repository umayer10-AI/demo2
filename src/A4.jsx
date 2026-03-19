import axios from 'axios';
import React, { Suspense } from 'react';
import A5 from './A5';

const api = async () => {
    const a = await axios.get("https://picsum.photos/v2/list")
    return a;
}
const f = api()

const A4 = () => {
    return (
        <div>
            <Suspense fallback={<h1>Loading....</h1>}>
                <A5 f={f}></A5>
            </Suspense>
        </div>
    );
};

export default A4;