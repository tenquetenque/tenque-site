import { useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "8px 0 25px",
  color: "black",
  background: "white",
  boxSizing: "border-box",
};

function NewsAdmin() {
  const [user, setUser] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [category, setCategory] = useState("新聞リリース");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [image, setImage] = useState("");
  const [text, setText] = useState("");

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });

  return () => unsubscribe();
}, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      alert("ログインに失敗しました。");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "news"), {
        category,
        title,
        date,
        image,
        text,
        createdAt: serverTimestamp(),
      });

      alert("記事を公開しました！");

      setCategory("新聞リリース");
      setTitle("");
      setDate("");
      setImage("");
      setText("");
    } catch (error) {
      console.error(error);
      alert("記事の公開に失敗しました。");
    }
  };

  // 管理者確認中
  

  // ログインしていない
  if (!user) {
    return (
      <div
        style={{
          maxWidth: "500px",
          margin: "150px auto",
          padding: "30px",
        }}
      >
        <h1>管理者ログイン</h1>

        <form onSubmit={handleLogin}>
          <label>メールアドレス</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <label>パスワード</label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />

          <button type="submit">
            ログイン
          </button>
        </form>
      </div>
    );
  }

  // ログインしているが管理者ではない
 
  // 管理者だけここが表示される
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "120px auto",
        padding: "30px",
      }}
    >
      <h1>ニュース投稿</h1>

      <button
        onClick={() => signOut(auth)}
        style={{
          marginBottom: "30px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        ログアウト
      </button>

      <form onSubmit={handleSubmit}>
        <label>カテゴリー</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={inputStyle}
        >
          <option>新聞リリース</option>
          <option>展覧会告知</option>
          <option>制作物進行状況</option>
          <option>発売発表</option>
        </select>

        <label>タイトル</label>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <label>日付</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={inputStyle}
        />

        <label>画像</label>

        <select
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={inputStyle}
        >
          <option value="">画像なし</option>
          <option value="/images/tascale.jpg">
            た★スケール
          </option>
          <option value="/images/tenkyupaper1samune.jpeg">
            天★Que新聞 第1号
          </option>
        </select>

        <label>本文</label>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows="12"
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            padding: "15px 30px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          公開する
        </button>
      </form>
    </div>
  );
}

export default NewsAdmin;