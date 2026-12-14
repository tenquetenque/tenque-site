import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { Link } from "react-router-dom";

function News() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "news"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const newsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setNews(newsData);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f3f3",
        color: "#333",
      }}
    >

      {/* NEWS ヘッダー */}
      <section
        style={{
          background: "#263746",
          padding: "80px 40px 180px",
          color: "white",
          position: "relative",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(80px, 12vw, 160px)",
            lineHeight: "0.9",
            margin: 0,
            fontWeight: "900",
          }}
        >
          News
        </h1>

        <p
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginTop: "25px",
          }}
        >
          お知らせ
        </p>

        <div
          style={{
            position: "absolute",
            right: "50px",
            bottom: "60px",
            fontSize: "16px",
          }}
        >
          Home　•　News
        </div>
      </section>

      {/* 白いニュースエリア */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "-100px auto 80px",
          background: "white",
          borderRadius: "14px",
          padding: "70px",
          position: "relative",
          zIndex: 2,
        }}
      >

        {news.map((item) => (
          <Link
            key={item.id}
            to={`/news/${item.id}`}
            style={{
              display: "block",
              textDecoration: "none",
              color: "inherit",
              marginBottom: "60px",
            }}
          >

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.3fr 1fr",
                gap: "55px",
                alignItems: "center",
                padding: "25px",
                borderRadius: "12px",
                transition: "0.3s",
              }}
            >

              {/* 画像 */}
              <div>
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      display: "block",
                      borderRadius: "10px",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      aspectRatio: "16 / 9",
                      background: "#ddd",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#888",
                    }}
                  >
                    NO IMAGE
                  </div>
                )}
              </div>

              {/* 右側 */}
              <div>

                <div
                  style={{
                    display: "inline-block",
                    border: "2px solid #2585e8",
                    borderRadius: "30px",
                    padding: "7px 18px",
                    color: "#2585e8",
                    fontWeight: "bold",
                    marginBottom: "25px",
                  }}
                >
                  {item.category}
                </div>

                <h2
                  style={{
                    fontSize: "clamp(24px, 3vw, 40px)",
                    lineHeight: "1.35",
                    margin: "0 0 25px",
                  }}
                >
                  {item.title}
                </h2>

                <p
                  style={{
                    color: "#777",
                    fontSize: "18px",
                  }}
                >
                  {item.date}
                </p>

              </div>

            </div>

          </Link>
        ))}

      </section>
    </div>
  );
}

export default News;