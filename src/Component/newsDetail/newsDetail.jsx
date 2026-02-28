import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import "./newsDetail.css"

const NewsDetail = ({ mood }) => {
    const id = useParams().id
    const [loading, setLoading] = useState(false)
    const [news, setNews] = useState(null)

    useEffect(() => {
        setLoading(true)
        const getSingleNews = async () => {
            const SingleNews = await axios.get(`https://techcrunch.com/wp-json/wp/v2/posts/${id}`)
            setNews(SingleNews.data)
            setLoading(false)
        }
        getSingleNews()
    }, [id])

    return (
        <>
            {
                loading || !news ? <div className="loader-container">
                    <div className="loader"></div>
                </div>
                    :
                    <div className="newsdetail-box" style={{ color: mood ? "black" : "white" }}>
                        <h1>{news.title.rendered}</h1>
                        <h3>author:{news.yoast_head_json.author}</h3>
                        <span>Update Date:{news.date}</span>
                        <img src={news.yoast_head_json.og_image[0].url} alt="imges" />
                        <p>{news.yoast_head_json.description}</p>
                        <p className="single-news"
                            style={{ color: mood ? "black" : "#ddd" }}
                            dangerouslySetInnerHTML={{
                                __html: news.content.rendered
                            }}
                        />
                    </div>
            }
        </>
    )
}
export default NewsDetail