function StarRating({ rating }){
    return (
        <span style={{ color: "#FBBF24", fontSize: 13, letterSpacing: 1}}>
            {"★".repeat(Math.floor(rating))}
            {rating % 1 >= 0.5 ? "1/2": ""}
        </span>
    )
}

export default StarRating;