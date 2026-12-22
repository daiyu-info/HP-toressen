/**
 * 予約台帳の読み書き（サーバー側だけで使う）。
 *
 * 定員は毎回 CAPACITY 人。席には 1〜10 の番号を振り、データベースの決まり（同じ講習の同じ番号は1人だけ）で
 * 同時に押さえようとしても絶対に定員を超えないようにしている。キャンセルした方は記録に残し、席だけ空ける。
 */
import { SCHEDULE } from "@/data/schedule";
import { addDays, day, shortEnd, wareki } from "@/lib/schedule";
import { db, ensureSchema } from "./db";

export const CAPACITY = 10;

export type Person = { id: number; name: string; tel: string; via: "phone" | "web"; form: boolean; paid: boolean; memo: string };

export type TermView = {
  key: string; // 例: tama|2027-01-19
  course: string; // 講習の名前
  date: string; // 令和9年1月19日（火）〜21日（木）
  due: string; // 申込書・入金の締切（開始日の1週間前）
  past: boolean; // 締切を過ぎている
  people: Person[];
  cancelled: (Person & { at: string })[]; // キャンセルした方（新しい順）。元に戻せる
};

const COURSE_NAME = { tama: "玉掛け技能講習", crane: "小型移動式クレーン運転技能講習" } as const;

export function termKey(course: string, start: string) {
  return `${course}|${start}`;
}

/** 台帳に出す日程（data/schedule.ts のうち、最終日を過ぎていないもの。先の日程もすべて） */
function terms(today: Date) {
  return SCHEDULE.filter((x) => day(x.end) >= today).sort((a, b) => a.start.localeCompare(b.start) || a.course.localeCompare(b.course));
}

export function isTerm(course: string, start: string) {
  return SCHEDULE.some((x) => x.course === course && x.start === start);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const person = (r: any): Person => ({ id: Number(r.id), name: r.name, tel: r.tel, via: r.via, form: r.form, paid: r.paid, memo: r.memo });

export async function getBoard(today: Date): Promise<TermView[]> {
  await ensureSchema();
  const list = terms(today);
  const { rows } = await db().query(
    `select id, course, to_char(start, 'YYYY-MM-DD') as start, name, tel, via, form, paid, memo,
            to_char(cancelled_at at time zone 'Asia/Tokyo', 'FMMM"月"FMDD"日" HH24:MI') as at
       from bookings order by created_at, id`,
  );
  return list.map((x) => {
    const s = day(x.start), e = day(x.end), due = addDays(s, -7);
    const mine = rows.filter((r) => r.course === x.course && r.start === x.start);
    return {
      key: termKey(x.course, x.start),
      course: COURSE_NAME[x.course],
      date: `${wareki(s)}〜${shortEnd(s, e)}`,
      due: wareki(due),
      past: today > due,
      people: mine.filter((r) => !r.at).map(person),
      cancelled: mine.filter((r) => r.at).reverse().map((r) => ({ ...person(r), at: r.at })),
    };
  });
}

/** 席を1つ押さえる。満員なら null */
export async function addBooking(course: string, start: string, name: string, tel: string, via: "phone" | "web" = "phone") {
  await ensureSchema();
  for (let i = 0; i < 5; i++) {
    const { rows } = await db().query(
      `insert into bookings (course, start, seat, name, tel, via, form)
       select $1, $2::date, s, $3, $4, $5, $5 = 'web'
         from generate_series(1, ${CAPACITY}) as s
        where s not in (select seat from bookings where course = $1 and start = $2::date and cancelled_at is null)
        order by s limit 1
       on conflict (course, start, seat) where cancelled_at is null do nothing
       returning id`,
      [course, start, name, tel, via],
    );
    if (rows.length) return Number(rows[0].id);
    const { rows: c } = await db().query(`select count(*)::int as n from bookings where course = $1 and start = $2::date and cancelled_at is null`, [course, start]);
    if (c[0].n >= CAPACITY) return null;
    // 同じ瞬間に別の方が同じ席を取った。もう一度空いている席を探す
  }
  return null;
}

export async function setFlag(id: number, key: "form" | "paid", value: boolean) {
  await ensureSchema();
  await db().query(`update bookings set ${key === "form" ? "form" : "paid"} = $2 where id = $1 and cancelled_at is null`, [id, value]);
}

export async function setMemo(id: number, memo: string) {
  await ensureSchema();
  await db().query(`update bookings set memo = $2 where id = $1`, [id, memo]);
}

export async function cancelBooking(id: number) {
  await ensureSchema();
  await db().query(`update bookings set cancelled_at = now() where id = $1 and cancelled_at is null`, [id]);
}

/**
 * キャンセルを元に戻す。空いている席に入れ直す（満員なら戻せず false）。
 * 同じ瞬間に別の方が同じ席を取ったときは、データベースの決まりで弾かれるので、もう一度探す。
 */
export async function restoreBooking(id: number) {
  await ensureSchema();
  for (let i = 0; i < 5; i++) {
    const { rows } = await db().query(
      `select s from bookings b, generate_series(1, ${CAPACITY}) as s
        where b.id = $1 and b.cancelled_at is not null
          and s not in (select seat from bookings where course = b.course and start = b.start and cancelled_at is null)
        order by s limit 1`,
      [id],
    );
    if (!rows.length) return false;
    try {
      const r = await db().query(`update bookings set seat = $2, cancelled_at = null where id = $1 and cancelled_at is not null`, [id, rows[0].s]);
      return r.rowCount === 1;
    } catch (e) {
      if ((e as { code?: string }).code !== "23505") throw e;
    }
  }
  return false;
}

/** 講習ごとの申込人数（キャンセルした方は数えない）。キーは "tama|2027-01-19" */
export async function seatCounts(): Promise<Record<string, number>> {
  await ensureSchema();
  const { rows } = await db().query(
    `select course, to_char(start, 'YYYY-MM-DD') as start, count(*)::int as n from bookings where cancelled_at is null group by 1, 2`,
  );
  return Object.fromEntries(rows.map((r) => [termKey(r.course, r.start), r.n]));
}
