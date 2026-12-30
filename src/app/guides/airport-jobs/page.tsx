import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { pageGraph } from "@/lib/schema";

const GUIDE_TITLE = "空港で働く仕事の種類｜仕事内容・なり方・役割の違い";
const GUIDE_DESCRIPTION =
  "空港で働く仕事を、航空会社・空港運営会社・関連会社などの応募先から比較。旅客・ランプ・航空保安検査の求人条件、航空整備士と空港施設の技術職の違い、飛行に関わる仕事の進路を整理します。";

export const metadata: Metadata = {
  title: GUIDE_TITLE,
  description: GUIDE_DESCRIPTION,
  alternates: { canonical: "/guides/airport-jobs" },
};

export default function AirportJobsGuide() {
  return <article className="max-w-4xl space-y-9 leading-8">
    <JsonLd data={pageGraph({path:"/guides/airport-jobs",name:GUIDE_TITLE,description:GUIDE_DESCRIPTION,trail:[{name:"しごと図鑑",path:""},{name:"仕事のガイド",path:"/guides"},{name:"空港で働く仕事",path:"/guides/airport-jobs"}]})} />
    <nav className="text-sm text-[var(--muted)]"><Link className="underline" href="/guides">仕事のガイド</Link> / 空港で働く仕事</nav>
    <header className="space-y-3"><p className="text-sm font-bold text-[var(--accent)]">AIRPORT / WHO DOES WHAT</p>
      <h1 className="text-3xl font-bold">空港で働く仕事の種類。誰が何をしている？</h1>
      <p>「空港で働きたい」といっても、航空会社に入る必要があるとは限りません。飛行機の切符や搭乗を扱う仕事、空港そのものを運営する仕事、機体を整備する仕事は、募集する会社が違います。まずどんなものを担当したいかを決めると、希望する空港で求人を探しやすくなります。</p>
    </header>
    <section className="space-y-3">
      <h2 className="text-2xl font-bold">接客も整備も「何を扱うか」で応募先が変わる</h2>
      <dl className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-[var(--border)] p-4"><dt className="font-bold">航空券・搭乗手続きを扱いたい</dt><dd>旅客サービス職。ANAエアポートサービス、JALスカイなどが、チェックイン、手荷物受付、搭乗口・乗り継ぎの案内を業務として紹介しています。</dd></div>
        <div className="rounded-lg border border-[var(--border)] p-4"><dt className="font-bold">空港を利用する人に案内したい</dt><dd>空港運営会社や関連会社の案内・サービス職も探しましょう。成田国際空港のグループ採用情報には空港内の案内サービスを担う会社も掲載されています。</dd></div>
        <div className="rounded-lg border border-[var(--border)] p-4"><dt className="font-bold">飛行機そのものを点検・修理したい</dt><dd><Link className="underline" href="/jobs/aircraft-maintenance-engineer">航空整備士</Link>。航空機の装備品や機体の点検、修理、整備記録が主な仕事です。担当に応じた資格・訓練の条件を確認します。</dd></div>
        <div className="rounded-lg border border-[var(--border)] p-4"><dt className="font-bold">ターミナルなど空港の施設を支えたい</dt><dd>空港運営会社の技術系職種も候補です。例えば成田国際空港株式会社（NAA）は、技術系を土木・建築・機械・電気・情報通信の分野に分けて紹介しています。航空整備士とは整備する対象が異なります。</dd></div>
      </dl>
      <p>同じ「成田空港で働く」求人でも、NAA本体の仕事、NAAグループ各社の仕事、航空会社の仕事は同一の募集ではありません。<a className="underline" href="https://www.narita-airport.jp/ja/company/recruit/">成田国際空港の採用情報</a>からグループ採用ページに進むと、希望する会社を選んで募集要項を調べられます。勤める空港と、雇用主になる会社を別々に確認してください。</p>
    </section>
    <section className="space-y-3">
      <h2 className="text-2xl font-bold">地上職を比較するなら、実際の募集条件を見る</h2>
      <dl className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-[var(--border)] p-4"><dt className="font-bold">旅客サービス</dt><dd>地上で航空券・搭乗客を扱います。飛行機に乗務する客室乗務員とは勤務場所が異なります。</dd></div>
        <div className="rounded-lg border border-[var(--border)] p-4"><dt className="font-bold"><Link className="underline" href="/jobs/airport-ramp-agent">ランプサービス</Link></dt><dd>航空機の地上支援に関わる職種。求人で使われる「グランドハンドリング」は旅客・貨物・ランプ等も含む場合があります。募集区分を見て選びます。</dd></div>
        <div className="rounded-lg border border-[var(--border)] p-4"><dt className="font-bold">航空保安検査スタッフ</dt><dd>搭乗する人や手荷物の安全を確認します。航空会社から委託された検査会社が採用する例もあります。セノンの航空保安検査の中途採用では18歳以上・経験不問、資格取得支援制度を案内しています。これは同社の募集例です。</dd></div>
      </dl>
      <h3 className="text-xl font-bold">2028年春に専門学校・高専を卒業予定なら</h3>
      <p>ANAエアポートサービスでは2028年3月卒業・修了見込みの専門学校・高専の学生を対象とする新卒正社員募集が公表されています。主な勤務地は羽田空港です。旅客サービスでは英検2級以上またはTOEIC550点以上の語学力が望ましく、ランプサービスでは指定された入社前の時期までに普通自動車免許（AT）の取得が必要です。語学の目安は望ましい条件で、両職種共通の必須国家資格ではありません。</p>
      <p>この募集例では2026年12月1日受付開始、グループ共通プレエントリーが2027年1月24日23時59分、Webエントリーシート・Web適性検査が1月25日23時59分締切です（2026年12月29日確認）。希望する職種だけでなく、卒業年度、免許取得時期、応募手続きがすべて合うかを確認しましょう。中途採用や別の年度の応募者は別の公式募集要項を参照してください。</p>
    </section>
    <section className="space-y-3">
      <h2 className="text-2xl font-bold">飛行そのものに関わりたい人の進路</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li><Link className="underline" href="/jobs/air-traffic-controller">航空管制官</Link>：航空交通を調整する仕事。国家公務員の採用試験、研修、技能試験という経路を調べます。</li>
        <li><Link className="underline" href="/jobs/airline-pilot">エアラインパイロット</Link>：飛行機を操縦する仕事。航空会社等の養成・採用経路や資格要件を確認します。</li>
        <li><Link className="underline" href="/jobs/flight-attendant">客室乗務員</Link>：機内の旅客サービスに加え安全を守る仕事。会社の募集要項、入社後の保安訓練を確認します。</li>
      </ul>
      <p>機体に関わりたいけれど何を選ぶか迷う場合は、<Link className="underline" href="/guides/ground-handling-vs-maintenance">航空整備士とグランドハンドリングの違い</Link>も参考になります。</p>
    </section>
    <section className="space-y-3">
      <h2 className="text-2xl font-bold">希望の空港は決まっているが、会社が分からないとき</h2>
      <p>成田空港の例では、成田国際空港株式会社が運営する就職情報・相談窓口「NAA JOB PORT」で空港関連の企業や仕事の情報を案内しています。<a className="underline" href="https://www.narita-airport.jp/ja/company/recruit/jobport/for-individuals/">求職者向け案内</a>を見て、必要に応じて窓口に相談できます。希望空港が成田以外なら、その空港の公式運営会社サイトに採用情報や関連会社一覧があるかを調べるところから始めましょう。</p>
    </section>
    <section className="space-y-2"><h2 className="text-xl font-bold">公式募集要項・資料</h2><ul className="list-disc space-y-2 pl-5">
      <li><a className="underline" href="https://www.anaas.ana-g.com/recruit/info/new_rev1.pdf">ANAエアポートサービス｜2028年度新卒正社員募集（専門学校等対象）</a></li>
      <li><a className="underline" href="https://www.anaas.ana-g.com/products/ps/">ANAエアポートサービス｜旅客サービス</a>／<a className="underline" href="https://www.jalsky.co.jp/business/">JALスカイ｜事業紹介</a></li>
      <li><a className="underline" href="https://www.narita-airport.jp/ja/company/recruit/">成田国際空港｜採用情報</a>／<a className="underline" href="https://career.narita-airport.jp/recruit/works/naa-work/index.html">NAA｜仕事紹介</a></li>
      <li><a className="underline" href="https://www.narita-airport.jp/ja/company/recruit/jobport/for-individuals/">NAA JOB PORT｜求職者向け案内</a></li>
      <li><a className="underline" href="https://www.senon.co.jp/recruit/information_career/">セノン｜中途向け航空保安検査募集</a>／<a className="underline" href="https://www.mlit.go.jp/koku/content/001597203.pdf">国土交通省｜保安検査業務の実施形態</a></li>
      <li><a className="underline" href="https://www.mlit.go.jp/koku/koku_fr5_000058.html">国土交通省｜グランドハンドリング</a>／<a className="underline" href="https://www.mlit.go.jp/koku/atc/work.html">航空管制官の仕事内容</a>／<a className="underline" href="https://www.mlit.go.jp/koku/15_bf_000299.html">航空従事者の資格制度</a></li>
    </ul><p className="text-sm text-[var(--muted)]">資料確認：2026年12月29日～30日（既存制度資料は2026年10月21日）。採用条件・募集年度・配属先は各社の現行募集要項で確認してください。</p></section>
  </article>;
}
