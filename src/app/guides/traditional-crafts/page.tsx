import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph } from "@/lib/schema";

const GUIDE_TITLE = "伝統工芸の職人になるには｜産地・修業先の調べ方";
const GUIDE_DESCRIPTION =
  "竹細工、桶、筆、漆、和紙、刀剣の職人を比較。産地の調べ方、工房・研修先の探し方、伝統工芸士認定との違いを整理し、修業に入る前に確認すべき契約・報酬・期間もまとめています。工房・学校・自治体の研修情報の探し方も扱います。";

export const metadata: Metadata = {
  title: GUIDE_TITLE,
  description: GUIDE_DESCRIPTION,
  alternates: { canonical: "/guides/traditional-crafts" },
};

const crafts = [
  {slug:"bamboo-artisan",name:"竹細工職人",point:"竹を割る・ひごを作る・編む。産地と技法によって作るものが変わる。"},
  {slug:"barrel-maker",name:"桶職人",point:"木を削って組み、締める。材料と接合の技術が中心。"},
  {slug:"brush-maker",name:"筆職人",point:"毛を選別・組み合わせ、用途に合った筆先を作る。"},
  {slug:"urushi-lacquerer",name:"漆芸家",point:"下地、塗り、研ぎなど工程ごとの技能が必要。"},
  {slug:"washi-papermaker",name:"和紙職人",point:"原料処理と紙漉き。地域で原料と製法が異なる。"},
  {slug:"swordsmith",name:"刀鍛冶",point:"刀剣の鍛造。修業制度や資格要件は別途確認が必要。"},
];

export default function CraftsGuide() {
  return <article className="max-w-4xl space-y-9 leading-8">
    <JsonLd data={pageGraph({path:"/guides/traditional-crafts",name:GUIDE_TITLE,description:GUIDE_DESCRIPTION,trail:[{name:"しごと図鑑",path:""},{name:"仕事のガイド",path:"/guides"},{name:"伝統工芸の職人になるには",path:"/guides/traditional-crafts"}]})} />
    <nav className="text-sm text-[var(--muted)]"><Link className="underline" href="/guides">仕事のガイド</Link> / 伝統工芸の職人</nav>
    <header className="space-y-3"><p className="text-sm font-bold text-[var(--accent)]">CRAFT / PATHS INTO WORK</p>
      <h1 className="text-3xl font-bold">伝統工芸の職人になるには。まず何を探す？</h1>
      <p>未経験なら、まず作りたい品と工程を選び、産地の職業訓練や工房の募集を調べます。訓練ごとに年齢・学歴・基礎技能などの条件が異なり、修了しても採用が約束されるわけではありません。以下の実例で、応募できるか、いつ何を用意するか、費用を比べられます。</p>
    </header>
    <section className="space-y-3"><h2 className="text-2xl font-bold">素材と作業で職種を選ぶ</h2>
      <p>「伝統工芸士」は、産地での製造実務経験が満12年以上あり、実技・知識・面接の試験に合格した人の称号です。職人を目指す前に取得する必須資格ではありません。</p>
    </section>
    <section className="space-y-3"><h2 className="text-2xl font-bold">どんな仕事をする？ 素材と作業で比較</h2>
      <ul className="grid gap-3 md:grid-cols-2">{crafts.map(c=><li className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5" key={c.slug}>
        <h3 className="font-bold text-lg"><Link className="underline" href={`/jobs/${c.slug}`}>{c.name} ↗</Link></h3><p>{c.point}</p></li>)}</ul>
    </section>
    <section className="space-y-5"><h2 className="text-2xl font-bold">研修先を選ぶ前に、応募条件と選考を確かめる</h2>
      <p>同じ公的研修でも、未経験で応募できるか、どんな選考があるか、費用がどこまで含まれるかは違います。以下は令和9年度の募集要項をもとにした比較です。</p>
      <section className="space-y-2"><h3 className="text-xl font-bold">竹細工を学びたい人｜大分県立竹工芸訓練センター</h3>
        <p>別府の竹工芸科は2年課程です。一般入校選考の対象は、2027年4月1日時点で18～39歳の人のうち、離転職者・一般求職者、または同年3月に高校・大学・短大・専門学校を卒業見込みの人です。</p>
        <p>出願は2027年1月29日17時必着。求職者と大学・短大・専門学校の卒業見込み者は、出願前に居住地を管轄するハローワークで職業相談を行い、願書を入手します。県外在住でも同じ窓口を通じて取り寄せます。高校卒業見込み者は学校の進路指導に相談してください。職歴のある定時制高校卒業見込み者はハローワークでの相談も必要です。</p>
        <p>選考は2月14日で、適性検査、数学（中学～数Ⅰ程度）、面接を行います。授業料は無料。実習服や保険などの入校経費は令和8年度実績で2年分66,465円です。令和9年度の確定額ではありません。</p>
        <p><a className="underline" href="https://www.pref.oita.jp/site/280/r9nyukou.html">大分県｜願書の入手方法</a>・<a className="underline" href="https://jsite.mhlw.go.jp/oita-roudoukyoku/content/contents/002898166.pdf">大分労働局｜募集要項と選考科目</a></p>
      </section>
      <section className="space-y-2"><h3 className="text-xl font-bold">漆芸の経験で課程を選ぶ｜石川県立輪島漆芸技術研修所</h3>
        <p>普通課程は3年です。中学校卒業程度の学力に加え、志望学科の基礎技術を習得したことが必要です。師匠または修学機関の代表者による基礎技術習得証明書を提出し、実技と面接を受けます。授業料・教材費は無料で、個人用具は約25万円です。</p>
        <p>特別課程は2年で、高校卒業者または所長が同等と認める人が対象です。選考には鉛筆淡彩写生、平面・立体構成、面接があります。授業料は無料ですが、教材・用具だけで約54万円（教材費年12万円を2年分、用具約30万円）かかります。生活費はこの試算に含みません。</p>
        <p>令和9年度の両課程は2026年11月19日で受付を終了しました。次の募集を検討する場合は、要項が更新されてから応募条件と日程を確認してください。</p>
        <p><a className="underline" href="https://www.pref.ishikawa.lg.jp/kyoiku/bunkazai/shikken/hutuubosyu.html">石川県｜普通課程</a>・<a className="underline" href="https://www.pref.ishikawa.lg.jp/kyoiku/bunkazai/shikken/tokubetubosyu.html">特別課程</a></p>
      </section>
      <section className="space-y-2"><h3 className="text-xl font-bold">仕事と研修日程を照らす｜京都市の漆工コース</h3>
        <p>京都市の漆工コースは、京都市の漆工業に関係する中小企業やその従業員で実務経験のある人、または従事を希望する人などが対象です。学生も応募対象に含まれ、理事長が適当と認めることも条件です。研修は2027年4月9日～2028年3月10日の月・水・金、原則9～16時です。</p>
        <p>第2回募集は2027年1月7日～2月11日。受講料は28万円の予定で、予算成立後に変更の可能性があります。道具や産地研修の実費約5万円も別にかかります。勤務中なら週3日の参加が可能かを先に確認すると、応募後の予定を立てやすくなります。</p>
        <p><a className="underline" href="https://www.city.kyoto.lg.jp/sankan/page/0000347110.html">京都市｜漆工コース募集と申込先</a></p>
      </section>
    </section>
    <section className="space-y-3"><h2 className="text-2xl font-bold">応募前に確認すること</h2>
      <p>「見習い募集」という表現でも、雇用契約と受講型研修では条件が異なります。就業を検討するときは、契約・報酬の有無、習得する工程、指導担当者、費用負担、独立や就職への道筋を尋ねることが重要です。入門から自動的に職人として独立できるとは限りません。</p>
      <p>産地・職業を俯瞰するには、<a className="underline" href="https://kougeihin.jp/learn/">伝統工芸 青山スクエアの工芸品・地域別一覧</a>が便利です。ただし一覧に載っていることは、現在の採用枠があることを意味しません。</p>
    </section>
    <section className="space-y-2"><h2 className="text-xl font-bold">参考にした一次情報</h2><ul className="list-disc space-y-2 pl-5">
      <li><a className="underline" href="https://kyokai.kougeihin.jp/master/">伝統的工芸品産業振興協会｜伝統工芸士の認定</a></li>
      <li><a className="underline" href="https://kougeihin.jp/craft_industry/mokkoutake/">伝統工芸 青山スクエア｜木工品・竹工品</a></li>
      <li><a className="underline" href="https://www.bunka.go.jp/seisaku/bunkazai/joseishien/bunkakensyuuzigyou/r07/index.html">文化庁｜工芸技術の研修事業（過去募集例）</a></li>
    </ul><p className="text-sm text-[var(--muted)]">資料確認：2026年12月29日。募集年度と受付状況は各募集要項で確認してください。</p></section>
  </article>;
}
