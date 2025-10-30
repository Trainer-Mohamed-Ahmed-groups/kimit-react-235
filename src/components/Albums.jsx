import { useEffect, useState } from "react";

export default function Albums() {
    const [albums, setAlbums] = useState([])

    useEffect(() => {
        console.log("Initial render")
        fetch("https://jsonplaceholder.typicode.com/albums")
            .then(res => res.json())
            .then(res => setAlbums(res))
    }, []);
    return (
        <div>
            <h2>Albums</h2>
            {
                albums.length > 0
                    ?
                    <ol>
                        {albums.map(album =>
                            <li key={album.id}>{album.title}</li>
                        )}
                    </ol>

                    : "Loading"
            }
        </div>
    )
}
