import { getImageUrl2 } from "../utils/getImgUrl";

export default function Gallery({ personData }) {
    const { name, img, profession, numOfAwards, awards, discoverd } = personData
    return (
        <div>
            <h1>Notable Scientists</h1>
            <section className="profile">
                <h2>{name}</h2>
                <img
                    className="avatar"
                    src={getImageUrl2(img)}
                    alt={name}
                    width={70}
                    height={70}
                />
                <ul>
                    <li>
                        <b>Profession: </b>
                        {profession}
                    </li>
                    <li>
                        <b>Awards: {numOfAwards} </b>
                        ({awards})
                    </li>
                    <li>
                        <b>Discovered: </b>
                        {discoverd}
                    </li>
                </ul>
            </section>
        </div>
    );
}
