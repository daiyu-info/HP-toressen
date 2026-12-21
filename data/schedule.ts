/**
 * 講習の日程と表示の設定（ここだけ直せば、トップページとWeb申し込みに反映されます）
 *
 * ■ 日程の入れ方
 *   決まった日程を、わかっている分だけ下の SCHEDULE に足してください。順番はばらばらでも大丈夫です。
 *   - course : "tama"（玉掛け）か "crane"（小型移動式クレーン。20時間・16時間コース共通）
 *   - start  : 開始日（"2027-01-19" の形で）
 *   - end    : 最終日
 *   - status : "空きあり" / "残りわずか" / "満員"
 *
 * ■ 自動でされること（日本時間の「今日」で判断します）
 *   - 開始日が PUBLISH_MONTHS か月先までの日程だけ表示します。それより先の日程は、入れておけば時期が来たら自動で出ます。
 *   - 申込締切（開始日の1週間前）を過ぎた日程は「受付終了」になり、申し込めなくなります。
 *   - 最終日を過ぎた日程は表示されなくなります（消さなくても大丈夫です）。
 *   - 表示できる日程が1件もないコースは、自動で「日程調整中」の表示になります。
 */

/** 何か月先までの日程を表示するか */
export const PUBLISH_MONTHS = 3;

/** true にすると、日程があっても全コース「日程調整中」の表示にします（臨時でお休みするときなど） */
export const FORCE_MITEI = false;

export type ScheduleEntry = {
  course: "tama" | "crane";
  start: string;
  end: string;
  status: "空きあり" | "残りわずか" | "満員";
};

// ※ いまは仮の日程です。本当の日程が決まったら書き換えてください。
export const SCHEDULE: ScheduleEntry[] = [
  { course: "tama", start: "2027-01-19", end: "2027-01-21", status: "満員" },
  { course: "tama", start: "2027-02-16", end: "2027-02-18", status: "残りわずか" },
  { course: "tama", start: "2027-03-16", end: "2027-03-18", status: "空きあり" },
  { course: "crane", start: "2027-04-20", end: "2027-04-22", status: "残りわずか" },
  { course: "crane", start: "2027-05-18", end: "2027-05-20", status: "空きあり" },
];
