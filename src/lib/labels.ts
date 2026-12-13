import type { Familiarity, Lifecycle, Rarity } from "@/types";

/**
 * 数値をそのまま出しても意味が伝わらないので、日本語の言い回しに落とす。
 * 基準の定義は src/data/taxonomy/rubric.json 側にある。
 */

export const RARITY_LABEL: Record<Rarity, string> = {
  1: "身近な仕事",
  2: "意識すると出会える仕事",
  3: "専門分野で出会う仕事",
  4: "日常では出会いにくい仕事",
  5: "特に出会う機会が少ない仕事",
};

export const FAMILIARITY_LABEL: Record<Familiarity, string> = {
  1: "業界の外では通じない名前",
  2: "名前としては知られていない",
  3: "見たことがある人はいる",
  4: "多くの人が名前を知っている",
  5: "子どもでも知っている",
};

export const LIFECYCLE_LABEL: Record<Lifecycle, string> = {
  traditional: "古くから続く",
  established: "定着している",
  emerging: "生まれたばかり",
  declining: "減りつつある",
};
