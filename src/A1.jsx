import React from 'react';

const A1 = () => {

    // localStorage.clear();
    // sessionStorage.clear()
    // localStorage.setItem("Name","Umayer")
    // const a = localStorage.getItem("Name");
    // localStorage.setItem("age",20)
    // const b = localStorage.getItem("age")
    // console.log(a,b)
    // localStorage.removeItem("name")

    // const a = {
    //     username: "Umayer",
    //     age:20,
    //     city: "Dhaka",
    //     district: "Narayangonj",
    // }
    // localStorage.setItem("user",JSON.stringify(a));

    // console.log(JSON.parse(localStorage.getItem("user")))

    // localStorage.setItem("basa","Fatullah")
    // console.log(localStorage.getItem("basa"))
    // localStorage.removeItem("basa")

    // localStorage.clear()

    const arr = [1,2,3,4,5];
    localStorage.setItem("array",JSON.stringify(arr))
    console.log(JSON.parse(localStorage.getItem("array")))

    return (
        <div>
            <h1 className='text-5xl font-bold'>Hello Umayer</h1>
        </div>
    );
};

export default A1;