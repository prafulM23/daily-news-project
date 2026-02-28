import "./news.css"
import { useEffect, useState } from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"
const News = () => {
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(false)
    const [news, setNews] = useState([])
    let navigate = useNavigate()

    useEffect(() => {
        setLoading(true)
        const getdata = async () => {
            const data = await axios.get(`https://techcrunch.com/wp-json/wp/v2/posts?per_page=10&page=${page}`)
            setLoading(false)
            setNews(data.data)
        }
        getdata()
    }, [page])

    const handleGoToDetails = (id) => {
        navigate(`/newsdetail/${id}`)
    }
    return (
        <>
            {
                loading ? <div className="loader-container">
                    <div className="loader"></div>
                </div>
                    : <div>
                        <div className="demo-main-box">
                            {news.map((product, index) => (
                                <div className="demo-box" onClick={() => handleGoToDetails(product.id)}>
                                    <img src={
                                        product.yoast_head_json.og_image[0].url
                                    } alt="imges" />
                                    <div className="demo-news">
                                        <h1>{product.yoast_head_json.og_title}</h1>
                                        <h5>author:{product.yoast_head_json.author}</h5>
                                        <span>Update Date:{product.date}</span>
                                        <p>description:{product.yoast_head_json.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="pagination">
                            <button onClick={() => page == 1 ? "" : setPage(page - 1)}>Prev</button>
                            <span style={{ color: "white" }}>{page}</span>
                            <button onClick={() => page == 5 ? "" : setPage(page + 1)}>Next</button>
                        </div>
                    </div>
            }
        </>
    )
}

export default News