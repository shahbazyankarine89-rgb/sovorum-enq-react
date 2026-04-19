export default function Card({name,imgUrl,price}) {
    return <div className="card">
        <img src={imgUrl} alt="" />
        <h2>{name}</h2>
        <span>{price}</span>
    </div>
}