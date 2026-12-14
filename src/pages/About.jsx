
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* メインタイトル */}
      <section className="about-hero">
        <p className="about-eyebrow">TEN★QUE / ABOUT</p>
        <h1>天★Queとは</h1>
        <h2>鑑賞を、つくる。</h2>
        <p className="about-lead">
          作品を見ることから、作品を考える。
        </p>
      </section>

      {/* ユニット紹介 */}
      <section className="about-section">
        <p className="about-number">01 / WHO WE ARE</p>
        <h2>天★Queとは</h2>
        <p>
  今日が鑑賞ハピネスデイ。
  天★Queは村井祐希とシエニーチュアンからなる鑑賞ユニットから始まった、
  あなたの鑑賞を手伝うグッズを制作・販売する不思議な通販会社です。
  この２人の修行方法が変わってる！不思議グッズの源である鑑賞エネルギーを集めるために日々些細なことも文字起こし、なんでも記録！報告！
  作品やみんなと話したことをみえる化しちゃう、鑑賞体験を鑑賞できるかたちに。
  硬軟とりまぜたトキメキの世界だ！
</p>
      </section>

      {/* コンセプト */}
      <section className="about-section about-highlight">
        <p className="about-number">02 / CONCEPT</p>
        <h2>鑑賞を、つくる。</h2>
        <p>
          作品は、つくられたときに完成するのでしょうか。
          誰かが作品を見て、感じたり、考えたり、
          思いがけない解釈をしたりする。
          その経験もまた、何かを生み出しているのではないでしょうか。
        </p>
        <p>
          天★Queは、作品そのものだけでなく、
          作品を見るという行為や、そこから生まれる経験にも目を向けます。
        </p>
      </section>

      {/* 活動紹介 */}
      <section className="about-section">
        <p className="about-number">03 / PROJECTS</p>
        <h2>作品から、経験へ。</h2>

        <div className="about-project">
          <span>PROJECT 01</span>
          <h3>作品のアメーバ</h3>
          <p>人が関わることで変化していく、参加型の作品。</p>
        </div>

        <div className="about-project">
          <span>PROJECT 02</span>
          <h3>た★スケール</h3>
          <p>作品のイメージや大きさを操作しながら鑑賞するためのキット。</p>
        </div>

        <div className="about-project">
          <span>PROJECT 03</span>
          <h3>鑑賞記録</h3>
          <p>作品を見た経験を記録し、見返したり、共有したりする試み。</p>
        </div>

        <div className="about-project">
          <span>PROJECT 04</span>
          <h3>天★Que新聞</h3>
          <p>活動や考えを伝え、作品との接点を広げるメディア。</p>
        </div>
      </section>

      {/* 最後のメッセージ */}
      <section className="about-ending">
        <h2>鑑賞をぷるんとさせよう。</h2>
        <p>
          見る人が変われば、見え方も変わる。
          あなたも天★Queの活動に触れてみてください。
        </p>
      </section>

    </main>
  );
}

export default About;
