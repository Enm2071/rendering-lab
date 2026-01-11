// En un archivo dentro de app/ (por ejemplo, app/page.js)

import React from 'react';

async function fetchCats() {
    console.log('Fetching cat data from API...');
    const res = await fetch('https://api.restful-api.dev/objects', {
        next: { revalidate: 60 },
    });
    const objs = await res.json();
    return objs;
}

export default async function Home() {
    const objs = await fetchCats();
    console.log(objs);
    return (
        <div>
            <h1>Server-Side Rendered Cats</h1>
            <ul>
                {objs.map((obj: any) => (
                    <li key={obj.id}>{obj.name}</li>
                ))}
            </ul>
        </div>
    );
}
