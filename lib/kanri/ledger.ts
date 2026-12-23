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

/** Web で申し込んだ方の申込書の情報（管理画面で申込書の PDF・写真を開くため） */
export type AppInfo = { course: string; mail: string; photo: number; license: number[] };

export type Person = {
  id: number; name: string; tel: string; via: "phone" | "web"; form: boolean; paid: boolean; memo: string; app: AppInfo | null;
  kind: "c16" | "c20" | null; // 小型移動式クレーンのコース（16時間／20時間）。玉掛けと、まだ選んでいない方は null
  isNew: boolean; // Web で申し込みがあり、事務所の方がまだ見ていない
  received: string; // 受け付けた日時（例：12月22日 10:15）
};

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
const person = (r: any): Person => ({
  id: Number(r.id), name: r.name, tel: r.tel, via: r.via, form: r.form, paid: r.paid, memo: r.memo, isNew: !r.seen, received: r.received,
  kind: r.course !== "crane" ? null : r.kind === "c16" || r.kind === "c20" ? r.kind : r.app_course === "c16" || r.app_course === "c20" ? r.app_course : null,
  app: r.app_course
    ? {
        course: r.app_course,
        mail: r.app_mail || "",
        photo: Number((r.files as any[]).find((f) => f.kind === "photo")?.id ?? 0),
        license: (r.files as any[]).filter((f) => f.kind === "license").map((f) => Number(f.id)),
      }
    : null,
});

export async function getBoard(today: Date): Promise<TermView[]> {
  await ensureSchema();
  const list = terms(today);
  const { rows } = await db().query(
    `select b.id, b.course, to_char(b.start, 'YYYY-MM-DD') as start, b.name, b.tel, b.via, b.form, b.paid, b.memo, b.seen, b.kind,
            to_char(b.created_at at time zone 'Asia/Tokyo', 'FMMM"月"FMDD"日" HH24:MI') as received,
            to_char(b.cancelled_at at time zone 'Asia/Tokyo', 'FMMM"月"FMDD"日" HH24:MI') as at,
            a.course as app_course, a.data->>'mail' as app_mail,
            (select coalesce(json_agg(json_build_object('id', f.id, 'kind', f.kind) order by f.id), '[]') from booking_files f where f.booking_id = b.id) as files
       from bookings b left join applications a on a.booking_id = b.id
      order by b.created_at, b.id`,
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

/**
 * 席を1つ押さえる。満員なら null。
 * 小型移動式クレーンは 16時間（c16）と 20時間（c20）を同じ日に行うので、どちらも course は "crane" で同じ席10個を分け合い、
 * どちらのコースかは kind に入れる（2つのコースの合計で10人まで）
 */
export async function addBooking(course: string, start: string, name: string, tel: string, via: "phone" | "web" = "phone", kind: string | null = null) {
  await ensureSchema();
  for (let i = 0; i < 5; i++) {
    const { rows } = await db().query(
      `insert into bookings (course, start, seat, name, tel, via, form, seen, kind)
       select $1, $2::date, s, $3, $4, $5, $5 = 'web', $5 <> 'web', $6
         from generate_series(1, ${CAPACITY}) as s
        where s not in (select seat from bookings where course = $1 and start = $2::date and cancelled_at is null)
        order by s limit 1
       on conflict (course, start, seat) where cancelled_at is null do nothing
       returning id`,
      [course, start, name, tel, via, kind],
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

/** Web 申し込みを「見た」にする（台帳のいちばん上のお知らせから消える） */
export async function markSeen(ids: number[]) {
  await ensureSchema();
  await db().query(`update bookings set seen = true where id = any($1::bigint[])`, [ids]);
}

/** お名前・電話番号を直す（電話で聞き間違えたときなど）。状況・メモ・席はそのまま */
export async function setContact(id: number, name: string, tel: string, kind: string | null = null) {
  await ensureSchema();
  await db().query(`update bookings set name = $2, tel = $3, kind = case when course = 'crane' and $4::text is not null then $4::text else kind end where id = $1`, [id, name, tel, kind]);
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

export type Upload = { kind: "photo" | "license"; type: string; data: Buffer };

/**
 * Web申し込みを台帳に入れる。席を1つ押さえ（満員なら "full"）、入力内容と写真を保存する。
 * token が同じ申し込みがすでにあれば、二重に入れずにそれを返す（送信ボタンの押し直しなど）。
 */
export async function addApplication(a: { token: string; course: string; termCourse: string; start: string; termForm: number[]; data: Record<string, string>; files: Upload[] }) {
  await ensureSchema();
  const { rows: dup } = await db().query(`select booking_id from applications where token = $1`, [a.token]);
  if (dup.length) return { ok: true as const, id: Number(dup[0].booking_id) };
  const id = await addBooking(a.termCourse, a.start, a.data.name, a.data.tel, "web", a.termCourse === "crane" ? a.course : null);
  if (!id) return { ok: false as const, reason: "full" as const };
  const c = await db().connect();
  try {
    await c.query("begin");
    await c.query(`insert into applications (booking_id, token, course, data, term_form) values ($1, $2, $3, $4, $5)`, [id, a.token, a.course, JSON.stringify(a.data), JSON.stringify(a.termForm)]);
    for (const f of a.files) await c.query(`insert into booking_files (booking_id, kind, type, data) values ($1, $2, $3, $4)`, [id, f.kind, f.type, f.data]);
    await c.query("commit");
    return { ok: true as const, id };
  } catch (e) {
    await c.query("rollback");
    // 保存できなかったので、押さえた席は消す（キャンセル扱いにせず、記録も残さない）
    await db().query(`delete from bookings where id = $1`, [id]);
    throw e;
  } finally {
    c.release();
  }
}

/** 申込書の PDF を作るための内容（Web で申し込んだ方だけ） */
export async function getApplication(id: number) {
  await ensureSchema();
  const { rows } = await db().query(
    `select a.course, a.data, a.term_form, to_char(a.applied_at at time zone 'Asia/Tokyo', 'YYYY-MM-DD') as applied, to_char(b.start, 'YYYY-MM-DD') as start
       from applications a join bookings b on b.id = a.booking_id where a.booking_id = $1`,
    [id],
  );
  return rows[0] as { course: string; data: Record<string, string>; term_form: number[]; applied: string; start: string } | undefined;
}

export async function getFile(fileId: number) {
  await ensureSchema();
  const { rows } = await db().query(`select booking_id, kind, type, data from booking_files where id = $1`, [fileId]);
  return rows[0] as { booking_id: string; kind: string; type: string; data: Buffer } | undefined;
}

export async function getPhotoOf(id: number) {
  await ensureSchema();
  const { rows } = await db().query(`select type, data from booking_files where booking_id = $1 and kind = 'photo' order by id limit 1`, [id]);
  return rows[0] as { type: string; data: Buffer } | undefined;
}
