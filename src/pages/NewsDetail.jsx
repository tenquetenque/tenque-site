import { useParams } from "react-router-dom";

const newsItems = [
  {
    id: 1,
    category: "新聞リリース",
    title: "天★Que新聞 第1号を発行しました",
    date: "2026.03.16",
    image: "/images/tenkyupaper1samune.jpeg",
    text: "天★Que新聞 第1号を発行しました。天★Queの活動や制作についてお知らせします。",
  },
  {
    id: 2,
    category: "展覧会告知",
    title: "天★Queの活動・展示のお知らせ",
    date: "2026.05.09",
    image: "/images/tascale.jpg",
    text: "天★Queの活動・展示についてのお知らせです。",
  },
  {
    id: 3,
    category: "制作物進行状況",
    title: "た★スケール制作進行中！",
    date: "2026.05.01",
    image: "/images/tascale.jpg",
    text: "た★スケールの制作が進行しています。",
  },
  {
    id: 4,
    category: "発売発表",
    title: "た★スケール発売開始！",
    date: "2026.05.09",
    image: "/images/tascale.jpg",
    text: "た★スケールの発売を開始しました。",
  },
];

function NewsDetail() {
  const { id } = useParams();

  const news = newsItems.find(
    (item) => item.id === Number(id)
  );

  if (!news) {
    return <h1>記事が見つかりません。</h1>;
  }

  return (
    <article className="news-detail">
      <p>{news.category}</p>

      <h1>{news.title}</h1>

      <p>{news.date}</p>

      <img src={news.image} alt={news.title} />

      <p>{news.text}</p>
    </article>
  );
}

export default NewsDetail;