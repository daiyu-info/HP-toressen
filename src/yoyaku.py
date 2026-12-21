import os as _os
ROOT=_os.path.dirname(_os.path.abspath(__file__))+'/'
import json,re
N='#14407C';G='#DDAE35';I='#1B2430';L='#C9D1DC';P='#EEF2F7'
FILL=open(ROOT+'fill/fill.js').read().strip()
IMG={'tama':'9d354a080219a9190de54473f15afaf8','c20':'0e33c3212bef54285f57b5b6faf8562a','c16a':'c14fce18c00dd7ebe10ac8b71a2b8875','c16b':'983689af68a0fa69fde71c7738022dd5'}
B='min-height: 52px; padding: 0 26px; border-radius: 4px; font: inherit; font-size: 17px; font-weight: 700; cursor: pointer'
pri=f'{B}; background: {G}; color: {N}; border: 2px solid {G}'
sec=f'{B}; background: #FFFFFF; color: {N}; border: 2px solid {N}'
inp=f'font: inherit; font-size: 17px; min-height: 50px; padding: 0 12px; border: 1px solid #7C8AA0; border-radius: 4px; width: 100%; box-sizing: border-box; background: #FFFFFF; color: {I}'
tagR='<span style="font-size: 14px; background: #A3281E; color: #FFFFFF; padding: 1px 8px; border-radius: 3px">必須</span>'
tagO='<span style="font-size: 14px; background: #E3E8EF; padding: 1px 8px; border-radius: 3px">任意</span>'
keys=[]
def lab(t,id,req): return f'<label for="{id}" style="font-size: 16px; font-weight: 700; display: flex; flex-wrap: wrap; gap: 8px; align-items: center">{t}{tagR if req else tagO}</label>'
def box(h,span=False): return f'<div style="display: flex; flex-direction: column; gap: 6px{"; grid-column: 1 / -1" if span else ""}">{h}</div>'
def f(t,id,ph,req=True,typ='text',span=False):
    keys.append(id); return box(lab(t,id,req)+f'<input id="{id}" type="{typ}" value="{{{{{id}}}}}" onChange="{{{{set_{id}}}}}" placeholder="{ph}" style="{inp}">',span)
def sel(id,opts,al=''):
    keys.append(id); a=f' aria-label="{al}"' if al else ''
    return f'<select id="{id}"{a} value="{{{{{id}}}}}" onChange="{{{{set_{id}}}}}" style="{inp}">'+''.join(f'<option value="{v}">{t}</option>' for v,t in opts)+'</select>'
def date(t,ids,eras):
    e,y,m,d=ids; num=lambda i,u:(keys.append(i),f'<span style="display: flex; align-items: center; gap: 6px; flex: 1 1 74px"><input id="{i}" aria-label="{t}の{u}" inputmode="numeric" value="{{{{{i}}}}}" onChange="{{{{set_{i}}}}}" style="{inp}; min-width: 0">{u}</span>')[1]
    return box(lab(t,e,True)+f'<div style="display: flex; flex-wrap: wrap; gap: 8px"><span style="flex: 1 1 110px">{sel(e,[("","元号")]+[(x,x) for x in eras])}</span>{num(y,"年")}{num(m,"月")}{num(d,"日")}</div>',True)
PREF='北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県'.split()
pf=[('','選んでください')]+[(x,x) for x in PREF]
def sect(t,h): return f'<section style="display: flex; flex-direction: column; gap: 16px; border-top: 2px solid {N}; padding-top: 18px"><h2 style="margin: 0; font-size: 21px; font-weight: 900; color: {N}">{t}</h2><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 18px 20px">{h}</div></section>'
def chk(id,t): return f'<label style="display: flex; gap: 12px; align-items: flex-start; font-size: 16px; line-height: 1.7; padding: 6px 0; grid-column: 1 / -1"><input type="checkbox" checked="{{{{{id}}}}}" onChange="{{{{chk_{id}}}}}" style="width: 24px; height: 24px; flex: none; margin: 2px 0 0"><span>{t}</span></label>'
def cond(v,h): return f'<sc-if value="{{{{{v}}}}}" hint-placeholder-val="{{{{ false }}}}">{h}</sc-if>'
def paper(var,key,photo=False):
    ph=cond('photo','<img src="{{photo}}" alt="証明写真" style="position: absolute; left: 82%; top: 7.2%; width: 10.8%; height: 9.6%; object-fit: cover">') if photo else ''
    return f'''<div style="position: relative; width: 100%; max-width: 820px; border: 1px solid {L}; box-sizing: border-box"><img src="/_blob/{IMG[key]}" alt="受講申込書" style="display: block; width: 100%; height: auto">{ph}<svg viewBox="0 0 910 1286" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%"><sc-for list="{{{{{var}.t}}}}" as="t" hint-placeholder-count="0"><text x="{{{{t.x}}}}" y="{{{{t.yy}}}}" font-size="{{{{t.s}}}}" text-anchor="{{{{t.a}}}}" fill="#14206E" font-weight="500">{{{{t.t}}}}</text></sc-for><sc-for list="{{{{{var}.o}}}}" as="o" hint-placeholder-count="0"><ellipse cx="{{{{o.x}}}}" cy="{{{{o.y}}}}" rx="{{{{o.rx}}}}" ry="{{{{o.ry}}}}" fill="none" stroke="#14206E" stroke-width="1.6"></ellipse></sc-for><sc-for list="{{{{{var}.c}}}}" as="c" hint-placeholder-count="0"><path d="{{{{c.d}}}}" fill="none" stroke="#14206E" stroke-width="2.4"></path></sc-for></svg></div>'''
summ=f'<div style="background: {P}; border-radius: 6px; padding: 18px 20px; font-size: 16px; line-height: 1.8"><strong style="font-size: 18px; color: {N}">{{{{selCourse}}}}</strong><br>{{{{selDate}}}}<br>受講料 {{{{selFee}}}}（テキスト代・税込）</div>'
h1=lambda t:f'<h1 style="margin: 0; font-size: 28px; line-height: 1.4; font-weight: 900; color: {N}">{t}</h1>'
form=(sect('受講する方',f('お名前','name','例：堺 太郎')+f('フリガナ','kana','例：サカイ タロウ')+f('旧姓・通称','old','修了証に併記したい方だけ',False,span=True)+date('生年月日',('era','by','bm','bd'),['昭和','平成'])+f('電話番号','tel','本人と連絡がとれる番号',typ='tel')+f('メールアドレス','mail','例：taro@example.com',typ='email'))
+sect('住所',f('郵便番号','zip','例：590-0152')+box(lab('都道府県','pref',True)+sel('pref',pf))+f('市区町村','city','例：堺市南区')+f('町名・番地・建物名','rest','例：和田2934-4'))
+sect('勤務先（個人の方は空欄でOK）',f('会社名','corp','',False,span=True)+f('会社の郵便番号','czip','',False)+box(lab('会社の都道府県','cpref',False)+sel('cpref',pf))+f('会社の市区町村','ccity','',False)+f('会社の町名・番地・建物名','crest','',False)+f('会社の電話番号','ctel','',False,'tel')+f('会社のFAX番号','cfax','',False,'tel')+chk('subsidy','人材開発支援助成金を利用します（利用する方だけチェック）'))
+cond('isC16',sect('お持ちの資格（16時間コースに必要です）',box(lab('資格の種類','lic',True)+sel('lic',[('','選んでください'),('skill','技能講習の修了証'),('license','運転士免許')]),True)
 +cond('licSkill',box(lab('修了した講習','lkindS',True)+sel('lkindS',[('','選んでください'),('玉掛け','玉掛け'),('床上操作式クレーン','床上操作式クレーン')])))+cond('licLicense',box(lab('免許の種類','lkindL',True)+sel('lkindL',[('','選んでください')]+[(x,x) for x in ['クレーン','デリック','クレーン・デリック','揚貨装置']])))
 +date('修了日・取得日',('lera','ly','lm','ld'),['昭和','平成','令和'])+f('修了証番号・免許証番号','lno','')+f('交付した機関・局の名前','lorg','例：堺トレーニングセンター')
 +box(lab('修了証・免許証の写し（両面）','licfile',True)+f'<input id="licfile" type="file" accept="image/*" multiple style="font: inherit; font-size: 16px; min-height: 50px">',True)))
+sect('証明写真',box(lab('写真を選ぶ（縦30mm×横24mm）','photofile',True)+'<input id="photofile" type="file" accept="image/*" onChange="{{setPhoto}}" style="font: inherit; font-size: 16px; min-height: 50px"><span style="font-size: 15px; line-height: 1.6">スマホで撮った写真も選べます。見本では、選ばなくても先に進めます。</span>',True))
+sect('領収書',box(lab('領収書の発行','receipt',True)+sel('receipt',[('','選んでください'),('no','希望しない'),('yes','希望する')]))+cond('wantReceipt',f('領収書の宛名','receiptName','会社名など')))
+sect('確認',f'<ul style="margin: 0; padding-left: 1.3em; font-size: 16px; line-height: 1.9; grid-column: 1 / -1"><li>虚偽の申請は違法行為で、修了証が無効になります。</li><li>異常気象・災害・交通事情で出席できなくなった方は、講習を延期します。</li><li>講義は日本語で行います。</li><li>服装は長袖・長ズボン、ヘルメット、安全靴です。</li><li>講習開始後の遅刻・早退・欠席は欠格となり、受講料は返金できません。</li><li>お客様の都合によるキャンセルの場合も、受講料は返金できません。</li></ul>'+chk('agree','上の注意事項をすべて確認しました。')+chk('agree2','申込書の同意事項（虚偽の記載がないこと、反社会的勢力に属さないこと、講習の妨害をしないことなど）に同意します。')))
common=''.join(f'<div style="display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid {L}"><dt style="flex: none; width: 4.5em; font-weight: 700; color: {N}">{k}</dt><dd style="margin: 0; min-width: 0">{v}</dd></div>' for k,v in [('服装','長袖・長ズボン、ヘルメット、安全靴'),('持ち物','雨天時は雨具。コースごとの持ち物は受講案内でお知らせします'),('時間','開始時刻を過ぎると受講できません。余裕を持ってお越しください'),('返金','お客様の都合によるキャンセルの場合、受講料は返金できません')])
body=f'''<div style="background: #FFFFFF; color: {I}; font-family: 'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic', sans-serif; min-height: 100%; overflow-wrap: anywhere">
<div style="background: #FFF3CF; font-size: 15px; line-height: 1.6; padding: 10px 20px; text-align: center">見本の画面です。日付と空き状況は仮のもので、入力した内容はどこにも送られません。</div>
<header style="background: {N}; color: #FFFFFF; padding: 16px 20px"><div style="max-width: 820px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 6px 24px; align-items: baseline; justify-content: space-between"><a href="Main.dc.html" style="color: #FFFFFF; text-decoration: none; font-size: 22px; font-weight: 900">堺トレーニングセンター</a></div></header>
<main style="max-width: 860px; margin: 0 auto; padding: 32px 20px 56px; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px">
<ol style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px"><sc-for list="{{{{steps}}}}" as="s" hint-placeholder-count="3"><li style="border-top: 6px solid {{{{s.bar}}}}; padding-top: 8px; font-size: 15px; font-weight: 700; color: {N}">{{{{s.label}}}}</li></sc-for></ol>
<sc-if value="{{{{is1}}}}" hint-placeholder-val="{{{{ true }}}}"><section style="display: flex; flex-direction: column; gap: 20px"><a href="Main.dc.html" style="align-self: flex-start; font-size: 16px; font-weight: 700; padding: 10px 0">ホームに戻る</a>{h1('コースと日程を選ぶ')}
<div role="group" aria-label="コース" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 10px"><sc-for list="{{{{courses}}}}" as="c" hint-placeholder-count="3"><button type="button" aria-pressed="{{{{c.on}}}}" onClick="{{{{c.pick}}}}" style="font: inherit; cursor: pointer; border-radius: 4px; padding: 14px 16px; text-align: left; line-height: 1.6; background: {{{{c.bg}}}}; color: {{{{c.fg}}}}; border: 2px solid {N}"><span style="display: block; font-size: 17px; font-weight: 900">{{{{c.name}}}}</span><span style="display: block; font-size: 16px">{{{{c.sub}}}}</span></button></sc-for></div>
{cond('isC16',f'<p style="margin: 0; background: {P}; border-radius: 6px; padding: 14px 18px; font-size: 16px; line-height: 1.8">16時間コースは、玉掛け・床上操作式クレーンの修了証か、クレーンなどの運転士免許をお持ちの方が対象です。</p>')}
<sc-if value="{{{{mitei}}}}" hint-placeholder-val="{{{{ false }}}}"><div style="border: 2px solid {N}; border-radius: 6px; padding: 22px 20px; display: flex; flex-direction: column; gap: 12px; align-items: flex-start"><p style="margin: 0; font-size: 20px; line-height: 1.6; font-weight: 900; color: {N}">次回の日程は、決まり次第このページとブログでお知らせします。</p><p style="margin: 0; font-size: 16px; line-height: 1.8">お急ぎの方や、人数の多い会社の方は、お電話でご相談ください。</p><a href="tel:0722926149" style="{pri}; display: inline-flex; align-items: center; text-decoration: none">電話で相談する 072-292-6149</a></div></sc-if>
<sc-if value="{{{{ari}}}}" hint-placeholder-val="{{{{ true }}}}"><ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px"><sc-for list="{{{{dates}}}}" as="d" hint-placeholder-count="3"><li style="border: 1px solid {L}; border-radius: 6px; padding: 18px 20px; display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; justify-content: space-between"><div style="flex: 1 1 260px; font-size: 20px; font-weight: 900; color: {N}; line-height: 1.5"><span style="display: inline-block">{{{{d.from}}}}〜</span><span style="display: inline-block">{{{{d.to}}}}</span></div><div style="display: flex; flex-wrap: wrap; gap: 14px; align-items: center"><span style="font-size: 16px; font-weight: 700; padding: 6px 12px; border-radius: 4px; background: {{{{d.bg}}}}; color: {{{{d.fg}}}}">{{{{d.status}}}}</span><sc-if value="{{{{d.open}}}}" hint-placeholder-val="{{{{ true }}}}"><button type="button" onClick="{{{{d.pick}}}}" style="{pri}">申し込む</button></sc-if><sc-if value="{{{{d.full}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" disabled style="{B}; background: #E3E8EF; color: #55606F; border: 2px solid #E3E8EF; cursor: not-allowed">申し込めません</button></sc-if></div></li></sc-for></ul>
<p style="margin: 0; font-size: 16px; line-height: 1.8">最低定員に満たない場合は、開催を中止することがあります。</p></sc-if>
<div style="background: {P}; border-radius: 6px; padding: 20px 20px 8px"><h2 style="margin: 0 0 12px; font-size: 19px; line-height: 1.5; font-weight: 900; color: {N}">申し込む前に確認してください</h2><dl style="margin: 0; font-size: 16px; line-height: 1.7">{common}</dl></div></section></sc-if>
{cond('is2',f"""<section style="display: flex; flex-direction: column; gap: 26px">{h1('申込書の内容を入力')}{summ}<div><button type="button" onClick="{{{{sample}}}}" style="{sec}">見本の内容を自動で入れる</button></div>{form}
{cond('err','<p role="alert" style="margin: 0; color: #A3281E; font-size: 16px; font-weight: 700; line-height: 1.7">{{errText}}</p>')}
<div style="display: flex; flex-wrap: wrap; gap: 12px"><button type="button" onClick="{{{{submit}}}}" style="{pri}">この内容で申し込む</button><button type="button" onClick="{{{{back}}}}" style="{sec}">日程を選び直す</button></div></section>""")}
{cond('is3',f"""<section style="display: flex; flex-direction: column; gap: 20px">{h1('お申し込みを受け付けました')}<p style="margin: 0; font-size: 17px; line-height: 1.8">{{{{name}}}} 様、お申し込みいただきありがとうございます。下記の振込先へ、受講料をお振り込みください。ご入金を確認した時点で受付完了となり、受講案内をお送りします。</p><div style="border: 3px solid {G}; border-radius: 8px; padding: 20px 22px 10px; background: #FFFFFF"><h2 style="margin: 0 0 10px; font-size: 22px; line-height: 1.5; font-weight: 900; color: {N}">お振り込みのご案内</h2><dl style="margin: 0; font-size: 17px; line-height: 1.7"><div style="display: flex; flex-wrap: wrap; gap: 2px 16px; padding: 10px 0; border-top: 1px solid {L}"><dt style="flex: 0 0 7em; font-weight: 700; color: {N}">受講料</dt><dd style="margin: 0; flex: 1 1 220px; min-width: 0"><strong style="font-size: 22px; color: {N}">{{{{selFee}}}}</strong>（テキスト代・税込）</dd></div><div style="display: flex; flex-wrap: wrap; gap: 2px 16px; padding: 10px 0; border-top: 1px solid {L}"><dt style="flex: 0 0 7em; font-weight: 700; color: {N}">振込期限</dt><dd style="margin: 0; flex: 1 1 220px; min-width: 0"><strong style="font-size: 20px; color: #A3281E">{{{{selDue}}}}</strong>まで（受講開始日の1週間前）</dd></div><div style="display: flex; flex-wrap: wrap; gap: 2px 16px; padding: 10px 0; border-top: 1px solid {L}"><dt style="flex: 0 0 7em; font-weight: 700; color: {N}">振込先</dt><dd style="margin: 0; flex: 1 1 220px; min-width: 0"><span style="display: inline-block">関西みらい銀行</span> <span style="display: inline-block">深井支店</span><br><span style="display: inline-block">普通</span> <strong style="font-size: 22px; letter-spacing: 0.06em; color: {N}">0119776</strong></dd></div><div style="display: flex; flex-wrap: wrap; gap: 2px 16px; padding: 10px 0; border-top: 1px solid {L}"><dt style="flex: 0 0 7em; font-weight: 700; color: {N}">口座名義</dt><dd style="margin: 0; flex: 1 1 220px; min-width: 0">カ）ダイユウコウギョウ</dd></div><div style="display: flex; flex-wrap: wrap; gap: 2px 16px; padding: 10px 0; border-top: 1px solid {L}"><dt style="flex: 0 0 7em; font-weight: 700; color: {N}">手数料</dt><dd style="margin: 0; flex: 1 1 220px; min-width: 0">振込手数料はお客様のご負担となります</dd></div></dl></div><p style="margin: 0; font-size: 16px; line-height: 1.8; background: {P}; border-radius: 6px; padding: 14px 18px">同じ内容を <strong>{{{{mailTo}}}}</strong> 宛にメールでお送りしました。メールが届かない場合は、お問い合わせフォームまたはお電話（072-292-6149）にてご連絡ください。</p><p style="margin: 0; font-size: 17px; line-height: 1.8">申込書の郵送は不要です。講習当日は、本人確認書類（運転免許証、マイナンバーカードなど）をお持ちください。</p>{summ}<div><button type="button" onClick="{{{{reset}}}}" style="{sec}">見本を最初から試す</button></div>
<div style="border-top: 2px solid {N}; padding-top: 22px; margin-top: 12px"><h2 style="margin: 0; font-size: 24px; line-height: 1.5; font-weight: 900; color: {N}">事務所に届く申込用紙</h2><p style="margin: 6px 0 16px; font-size: 16px; line-height: 1.8">入力した内容が、今の申込用紙にそのまま入ります。この部分は、申し込んだ方には見えません。</p>
{cond('pTama',paper('pa','tama',True))}{cond('pC20',paper('pa','c20',True))}{cond('isC16',paper('pa','c16a',True)+'<div style="height: 24px"></div>'+paper('pb','c16b'))}</div></section>""")}
</main></div>'''
keys=list(dict.fromkeys(keys))
js=FILL+'\n'+'''const KEYS = %s;
const SAMPLE = { name: '堺 太郎', kana: 'サカイ タロウ', era: '平成', by: '12', bm: '4', bd: '1', tel: '090-0000-0000', mail: 'taro@example.com', zip: '590-0000', pref: '大阪府', city: '堺市南区', rest: '見本町1-2-3', corp: '株式会社見本建設', czip: '590-0000', cpref: '大阪府', ccity: '堺市南区', crest: '見本町4-5-6', ctel: '072-000-0000', cfax: '072-000-0001', receipt: 'yes', receiptName: '株式会社見本建設', lic: 'skill', lkindS: '玉掛け', lera: '令和', ly: '7', lm: '6', ld: '18', lno: '000123', lorg: '堺トレーニングセンター', subsidy: true, agree: true, agree2: true };
const COURSES = [['tama', '玉掛け技能講習', '19時間・26,000円', '26,000円'], ['c20', '小型移動式クレーン運転技能講習', '20時間・58,000円', '58,000円'], ['c16', '小型移動式クレーン運転技能講習', '16時間・45,000円', '45,000円']];
const TERMS = { tama: [['令和9年1月19日（火）', '21日（木）', [9, 1, 19, 9, 1, 21], '満員'], ['令和9年2月16日（火）', '18日（木）', [9, 2, 16, 9, 2, 18], '残りわずか'], ['令和9年3月16日（火）', '18日（木）', [9, 3, 16, 9, 3, 18], '空きあり']], c: [['令和9年4月20日（火）', '22日（木）', [9, 4, 20, 9, 4, 22], '残りわずか'], ['令和9年5月18日（火）', '20日（木）', [9, 5, 18, 9, 5, 20], '空きあり']] };
class Component extends DCLogic {
constructor(p) {
super(p);
const st = Number((p && p.start) || 1), course = st === 4 ? 'c16' : 'tama', t = TERMS[st === 4 ? 'c' : 'tama'][1];
this.state = { ...this.blank(), step: Math.min(st, 3), course, term: st > 1 ? t : null, ...(st > 2 ? SAMPLE : {}) };
}
componentDidMount() { this.shown = this.state.step; }
componentDidUpdate() { if (this.shown === this.state.step) return; this.shown = this.state.step; try { window.scrollTo(0, 0); } catch (e) { /* 見本の表示だけなので何もしない */ } }
blank() { const o = { step: 1, course: 'tama', term: null, subsidy: false, agree: false, agree2: false, photo: '', errText: '' }; KEYS.forEach((k) => { o[k] = ''; }); return o; }
renderVals() {
const s = this.state, set = (o) => this.setState(o), cs = COURSES.find((c) => c[0] === s.course), c16 = s.course === 'c16';
const col = { '空きあり': ['#DDF0E3', '#14532D'], '残りわずか': ['#FDE9C4', '#7A3E00'], '満員': ['#E3E8EF', '#4A5463'] };
const v = { mitei: !!this.props.mitei, ari: !this.props.mitei, is1: s.step === 1, is2: s.step === 2, is3: s.step === 3, isC16: c16, pTama: s.course === 'tama', pC20: s.course === 'c20',
licSkill: s.lic === 'skill', licLicense: s.lic === 'license', wantReceipt: s.receipt === 'yes', photo: s.photo, err: !!s.errText, errText: s.errText,
subsidy: s.subsidy, agree: s.agree, agree2: s.agree2,
courses: COURSES.map(([k, name, sub]) => ({ name, sub, on: s.course === k, bg: s.course === k ? '#14407C' : '#FFFFFF', fg: s.course === k ? '#FFFFFF' : '#14407C', pick: () => set({ course: k }) })),
dates: TERMS[s.course === 'tama' ? 'tama' : 'c'].map((t) => ({ from: t[0], to: t[1], status: t[3], bg: col[t[3]][0], fg: col[t[3]][1], open: t[3] !== '満員', full: t[3] === '満員', pick: () => set({ step: 2, term: t, errText: '' }) })),
steps: ['1 日程を選ぶ', '2 内容を入力', '3 受付'].map((label, i) => ({ label, bar: i < s.step ? '#DDAE35' : '#C9D1DC' })),
selCourse: cs[1] + '（' + cs[2].split('・')[0] + '）', selFee: cs[3], selDate: s.term ? s.term[0] + '〜' + s.term[1] : '', selDue: s.term ? (() => { const a = s.term[2], d = new Date(2018 + a[0], a[1] - 1, a[2] - 7); return '令和' + (d.getFullYear() - 2018) + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日（' + '日月火水木金土'[d.getDay()] + '）'; })() : '', mailTo: s.mail || '',
back: () => set({ step: 1, errText: '' }), reset: () => set(this.blank()), sample: () => set({ ...SAMPLE, errText: '' }),
setPhoto: (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => set({ photo: r.result }); r.readAsDataURL(f); },
submit: () => {
const q = this.state, need = [['name', 'お名前'], ['kana', 'フリガナ'], ['era', '生年月日'], ['by', '生年月日'], ['bm', '生年月日'], ['bd', '生年月日'], ['tel', '電話番号'], ['mail', 'メールアドレス'], ['zip', '郵便番号'], ['pref', '都道府県'], ['city', '市区町村'], ['rest', '町名・番地']];
if (c16) need.push(['lic', '資格の種類'], [q.lic === 'license' ? 'lkindL' : 'lkindS', '資格の内容'], ['lera', '修了日・取得日'], ['ly', '修了日・取得日'], ['lm', '修了日・取得日'], ['ld', '修了日・取得日'], ['lno', '修了証番号・免許証番号'], ['lorg', '交付した機関']);
need.push(['receipt', '領収書の発行']); if (q.receipt === 'yes') need.push(['receiptName', '領収書の宛名']);
const miss = [...new Set(need.filter(([k]) => !String(q[k]).trim()).map((x) => x[1]))];
if (miss.length) return set({ errText: 'まだ入力されていません：' + miss.join('、') });
if (!q.agree || !q.agree2) return set({ errText: '「確認」の2つのチェックを入れてください。' });
set({ step: 3, errText: '' });
} };
KEYS.forEach((k) => { v[k] = s[k]; v['set_' + k] = (e) => set({ [k]: e.target.value }); });
['subsidy', 'agree', 'agree2'].forEach((k) => { v['chk_' + k] = (e) => set({ [k]: e.target.checked }); });
v.pa = { t: [], o: [], c: [] }; v.pb = v.pa;
if (s.step === 3 && s.term) {
const n = new Date(), y = (s.era === '昭和' ? 1925 : 1988) + Number(s.by), md = (n.getMonth() + 1) * 100 + n.getDate();
const age = s.by ? n.getFullYear() - y - (md < Number(s.bm) * 100 + Number(s.bd) ? 1 : 0) : '';
const pg = fillForm({ ...s, term: s.term[2], today: [n.getFullYear() - 2018, n.getMonth() + 1, n.getDate()], age, enclosed: true, lkind: s.lic === 'license' ? s.lkindL : s.lkindS });
pg.forEach((p) => p.t.forEach((t) => { t.yy = t.y + t.s * 0.36; }));
v.pa = pg[0]; if (pg[1]) v.pb = pg[1];
}
return v;
}
}''' % json.dumps(keys)
def page(t,b,w,h,j):
    return f'''<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>{t}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700;900&amp;display=swap">
<style>
body{{margin:0}}
a{{color:#14407C}}a:hover{{opacity:.8}}
</style>
</helmet>
{b}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
{j}
</script>
</body>
</html>'''
E='class Component extends DCLogic {\nrenderVals() { return {}; }\n}'
D=ROOT+'../project/'
HH=json.load(open(ROOT+'heights.json'))
def w(n,t,b,wd,h,j=E): open(D+n,'w').write(page(t,b,wd,h,j))
imp=lambda a,h:f'<div style="width: 100%"><dc-import name="Yoyaku"{a} hint-size="100%,{h}px"></dc-import></div>'
w('Yoyaku.dc.html','予約画面の見本',body,1280,HH[0],js)
for n in (2,3,4): w(f'Yoyaku{n}.dc.html',f'予約画面の見本 {n}',imp(f' start="{n}"',HH[n-1]),1280,HH[n-1])
w('YoyakuPhone.dc.html','予約画面の見本（スマホ）',imp('',HH[4]),390,HH[4])
c=json.load(open(D+'canvas.json'));y=0
for n,t,h in zip(['','2','3','4'],['予約1：日程を選ぶ（押して試せる）','予約2：申込書の内容を入力','予約3：受付と、事務所に届く申込用紙（玉掛け）','予約4：小クレ16時間コースの申込用紙（A・B）'],HH):
    c['boards'][f'Yoyaku{n}.dc.html']={'x':1830,'y':y,'w':1280,'h':h,'title':t,'expand':'fill','is_interactive':True}; y+=h+120
    if f'Yoyaku{n}.dc.html' not in c['order']: c['order'].append(f'Yoyaku{n}.dc.html')
c['boards']['YoyakuPhone.dc.html'].update(h=HH[4])
json.dump(c,open(D+'canvas.json','w'),ensure_ascii=False)
