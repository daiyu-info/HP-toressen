import os as _os
ROOT=_os.path.dirname(_os.path.abspath(__file__))+'/'
import json,datetime
NAVY='#14407C';GOLD='#DDAE35';INK='#1B2430';LINE='#C9D1DC';PALE='#EEF2F7'
W='width: 100%; max-width: 1160px; margin: 0 auto; padding: 0 20px; box-sizing: border-box'
def h2(t,sub=''):
    s=f'<h2 style="margin: 0; font-size: clamp(24px, 3vw, 32px); line-height: 1.4; font-weight: 900; color: {NAVY}">{t}</h2>'
    if sub: s+=f'<p style="margin: 8px 0 0; font-size: 16px; line-height: 1.8; max-width: 46em">{sub}</p>'
    return f'<div>{s}</div>'
def sec(id,body,bg='#FFFFFF'):
    return f'<section id="{id}" style="background: {bg}; padding: clamp(44px, 5vw, 60px) 0"><div style="{W}; display: flex; flex-direction: column; gap: 28px">{body}</div></section>'
def btn(t,h,primary=True):
    c=f'background: {GOLD}; color: {NAVY}; border: 2px solid {GOLD}' if primary else f'background: #FFFFFF; color: {NAVY}; border: 2px solid {NAVY}'
    return f'<a href="{h}" style="{c}; display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 24px; box-sizing: border-box; border-radius: 4px; font-size: 17px; font-weight: 700; text-decoration: none">{t}</a>'
nav=[('ホーム','#top'),('講習コース','#course'),('お申込みの流れ','#flow'),('外国籍の方へ','Gaikoku.dc.html'),('助成金','Joseikin.dc.html'),('よくある質問','#faq'),('講師紹介','Teacher.dc.html'),('ブログ','#news'),('アクセス','#access')]
navh=''.join(f'<a href="{u}" style="color: #FFFFFF; text-decoration: none; font-size: 15px; font-weight: 700; min-height: 48px; padding: 0 14px; display: inline-flex; align-items: center; white-space: nowrap">{t}</a>' for t,u in nav)
S='fill="none" stroke="#14407C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
ic={'course':'<path d="M24 5v13M24 18a5 5 0 1 1 0 10c-5 0-8 3-8 7a8 8 0 0 0 16 1"/>',
'flow':'<path d="M8 10h14v10H8zM26 28h14v10H26zM22 15h11v13M28 23l5 5 5-5"/>',
'dl':'<path d="M12 5h17l8 8v30H12zM29 5v8h8M24 20v13M18 28l6 6 6-6"/>',
'access':'<path d="M24 43S10 29 10 18a14 14 0 0 1 28 0c0 11-14 25-14 25z"/><circle cx="24" cy="18" r="5"/>'}
def quick(t,d,u,k):
    return f'<a href="{u}" style="display: flex; align-items: center; gap: 16px; background: #FFFFFF; border: 1px solid {LINE}; border-bottom: 4px solid {GOLD}; border-radius: 6px; padding: 18px; color: {INK}; text-decoration: none"><svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" {S} style="flex: none">{ic[k]}</svg><span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 18px; font-weight: 900; color: {NAVY}">{t}</span><span style="font-size: 14px; line-height: 1.5">{d}</span></span></a>'
def table(head,widths,rows,rowhead=False):
    o='<table class="t" style="width: 100%; font-size: 16px; line-height: 1.6; text-align: left">'
    if head: o+='<thead><tr>'+''.join(f'<th scope="col" style="width: {w}%; background: {NAVY}; color: #FFFFFF; padding: 12px 14px; font-weight: 700">{h}</th>' for h,w in zip(head,widths))+'</tr></thead>'
    o+='<tbody>'
    for i,r in enumerate(rows):
        o+='<tr>'
        for j,c in enumerate(r):
            w=f'width: {widths[j]}%; ' if not head and i==0 else ''
            if rowhead and j==0: o+=f'<th scope="row" style="{w}background: {PALE}; color: {NAVY}; padding: 14px; font-weight: 700; vertical-align: top; border-bottom: 1px solid {LINE}">{c}</th>'
            else: o+=f'<td style="{w}padding: 14px; vertical-align: top; border-bottom: 1px solid {LINE}">{c}</td>'
        o+='</tr>'
    return o+'</tbody></table>'
L=f'color: {NAVY}; font-weight: 700'
hero_svg='''<svg role="img" aria-label="クレーンのフックに2本のワイヤロープで鋼材を吊っている図" viewBox="0 0 480 460" style="width: 100%; max-width: 460px; height: auto; display: block">
<g stroke="#FFFFFF" stroke-width="4"><path d="M232 0V92M248 0V92"/></g>
<rect x="206" y="88" width="68" height="56" rx="8" fill="#F0B323"/><circle cx="240" cy="116" r="13" fill="#14407C"/>
<path d="M240 144v22a20 20 0 1 1-20 22" fill="none" stroke="#F0B323" stroke-width="13" stroke-linecap="round"/>
<g fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"><path d="M240 202L129 394M240 202L351 394"/></g>
<path d="M205 262.600A70 70 0 0 0 275 262.600" fill="none" stroke="#F0B323" stroke-width="3"/>
<text x="240" y="306" text-anchor="middle" fill="#F0B323" font-size="24" font-weight="700">60°</text>
<g fill="#9FB2CC"><path d="M50 350h380v12H50zM50 394h380v12H50z"/><path d="M50 362h380v32H50z" fill="#6F87A8"/></g>
<g fill="none" stroke="#FFFFFF" stroke-width="5"><rect x="122" y="346" width="14" height="64" rx="4"/><rect x="344" y="346" width="14" height="64" rx="4"/></g>
<path d="M0 452h480" stroke="#F0B323" stroke-width="4" stroke-dasharray="24 14"/></svg>'''
def step(n,t,d):
    return f'<li style="display: flex; gap: 18px; padding: 20px 0; border-bottom: 1px solid {LINE}"><span style="flex: none; width: 44px; height: 44px; border-radius: 50%; background: {NAVY}; color: #FFFFFF; font-size: 20px; font-weight: 900; display: flex; align-items: center; justify-content: center">{n}</span><div style="display: flex; flex-direction: column; gap: 4px"><h3 style="margin: 0; font-size: 19px; font-weight: 900; color: {NAVY}">{t}</h3><p style="margin: 0; font-size: 16px; line-height: 1.8">{d}</p></div></li>'
def faq(q,a):
    return f'<details style="border-top: 1px solid {LINE}"><summary style="cursor: pointer; padding: 18px 4px; font-size: 17px; line-height: 1.6; font-weight: 700; color: {NAVY}">{q}</summary><p style="margin: 0; padding: 0 4px 20px 32px; font-size: 16px; line-height: 1.9">{a}</p></details>'
PH=dict(zip('hero f1 f2 f3 f4 gakka gaikan jul jun b1 b3 nakanishi group logo kanban'.split(),'ad2aa951ac27b4a381c2861c4e888e3d 454979a2b2ba74649ba78c089d778cd3 b643b0ac3c86de2f61cac7f97d25afb3 03758306eff476c77dee0decad43b516 abfb1ea4d0cc5f2073237f908f9a7c20 0531426bdf6dbaac77e58a75808a2d5c 8a8791349316cbe6cae4e7080afec0d1 36b6d16c0826497799bc1001a3922a67 3cd4ae69997347016182a3a532bb64ed 1df8271f7e7d7deab81676bd36d7b4c5 b6d80837e2ae69994f0d7da5156bb418 24521bc35bcac270819b30d3061a7062 333cc8d54186528065dfd434625eb889 87b193f0a68b7e436ce75b2c12925f44 aa8371e566c54174a09b09108c5c7bea'.split()))
def slot(k,alt,r='16 / 9'): return f'<img src="/_blob/{PH[k]}" alt="{alt}" style="display: block; width: 100%; aspect-ratio: {r}; object-fit: cover; border-radius: 6px">'
B='https://www.sakaitc.com'
def logo(k,alt,w): return f'<img src="/_blob/{PH[k]}" alt="{alt}" style="display: block; flex: 0 1 {w}px; width: {w}px; min-width: 0; height: auto">'
body=f'''<div id="top" style="background: #FFFFFF; color: {INK}; font-family: 'Zen Kaku Gothic New', 'Hiragino Sans', 'Yu Gothic', sans-serif; overflow-wrap: anywhere">
<header style="background: {NAVY}; color: #FFFFFF"><div style="{W}; padding-top: 14px; padding-bottom: 14px; display: flex; flex-wrap: wrap; gap: 14px 24px; align-items: center; justify-content: space-between">
<div style="flex: 0 1 440px; min-width: min(100%, 320px); display: flex; gap: 12px 16px; align-items: center">{logo('logo','堺トレーニングセンター',200)}{logo('kanban','資格の受付 堺建設機械教習所',180)}</div>
</div>
<details class="menu sp" style="flex-direction: column; border-top: 1px solid #5A7BAA"><summary style="cursor: pointer; min-height: 52px; padding: 0 20px; display: flex; align-items: center; justify-content: center; gap: 12px; font-size: 17px; font-weight: 700"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#DDAE35" stroke-width="3" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>メニュー</summary><nav aria-label="スマホ用メニュー" style="display: grid; grid-template-columns: 1fr 1fr; padding: 0 6px 12px">{navh}</nav></details>
<nav class="pc" aria-label="メインメニュー" style="border-top: 1px solid #5A7BAA"><div style="{W}; padding: 0 6px; display: flex; flex-wrap: wrap">{navh}</div></nav></header>
<main>
<section style="background: #0C2348"><h1 style="margin: 0; font-size: 16px"><img src="/_blob/{PH['hero']}" alt="操縦席からあなたの物語が始まる" style="display: block; width: 100%; max-height: 680px; object-fit: cover"></h1></section>
<section aria-label="講習のご案内" style="background: #FFFFFF; padding: 36px 0"><div style="{W}; display: flex; flex-wrap: wrap; gap: 24px 40px; align-items: center; justify-content: space-between">
<div style="flex: 1 1 420px; min-width: 0"><p style="margin: 0; font-size: clamp(24px, 2.6vw, 32px); line-height: 1.4; font-weight: 900; color: {NAVY}"><span style="display: inline-block">建設現場で使う資格を、</span><span style="display: inline-block">堺で取る。</span></p><p style="margin: 6px 0 0; font-size: 17px; line-height: 1.7">大阪労働局長登録教習機関（登録第164号）</p></div>
<div class="btns" style="display: flex; flex-wrap: wrap; gap: 12px">{btn('講習コースを見る','#course')}{btn('日程を選んで申し込む','Yoyaku.dc.html',False)}</div></div></section>
<section aria-label="よく使うページ" style="background: {PALE}; padding: 28px 0"><div style="{W}; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 14px">
{quick('講習コース','コースごとの料金と時間','#course','course')}{quick('受講までの流れ','申し込みから当日まで','#flow','flow')}{quick('申込書・書類','PDFとWebフォーム','#download','dl')}{quick('アクセス','堺ICから車で約10分','#access','access')}</div></section>
'''
feat=[('<span style="display: inline-block">学びやすい、</span><span style="display: inline-block">集中できる</span><span style="display: inline-block">講習環境</span>','f1','重機の前に並ぶスタッフ'),('<span style="display: inline-block">ベテラン技術者の</span><span style="display: inline-block">手厚い技術指導</span>','f2','講師の中西雄一'),('<span style="display: inline-block">大阪労働局の</span><span style="display: inline-block">登録教習機関</span>','f3','大阪府の地図とセンターの場所'),('<span style="display: inline-block">通いやすい</span><span style="display: inline-block">学科・実技会場</span>','f4','重機の前で両手を広げるスタッフ')]
body+=f'''<section style="background: #FFFFFF; padding: clamp(44px, 5vw, 60px) 0 0"><div style="{W}; text-align: center; font-size: clamp(16px, 1.6vw, 19px); line-height: 2.1"><p style="margin: 0; font-size: clamp(22px, 2.6vw, 28px); font-weight: 900; color: {NAVY}; line-height: 1.6"><span style="display: inline-block">受講生の物語を、</span><span style="display: inline-block">応援します。</span></p><p style="margin: 16px auto 0; max-width: 34em">これからの日本を創る、安全を創る、そしてあなたのキャリアを創る。<br>その第一歩に、資格を取得してみませんか。</p></div></section>'''
body+=sec('feature',h2('トレーニングセンターの特徴')+f'<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(155px, 1fr)); gap: 14px">'+''.join(f'<div style="background: {NAVY}; color: #FFFFFF; border-top: 10px solid {GOLD}; border-radius: 6px; overflow: hidden; display: flex; flex-direction: column"><div style="background: #D8E0EA">{slot(k,a,"5 / 3").replace("border-radius: 6px","border-radius: 0")}</div><h3 style="margin: 0; padding: 16px 10px 20px; font-size: clamp(16px, 1.6vw, 19px); line-height: 1.6; text-wrap: balance; font-weight: 900; text-align: center">{t}</h3></div>' for t,k,a in feat)+'</div>')
hours=f'''<div style="display: flex; flex-direction: column; gap: 10px"><div style="display: flex; gap: 4px; font-weight: 700; text-align: center"><div style="flex: 12 1 0; min-width: 0; background: {NAVY}; color: #FFFFFF; padding: 18px 6px"><span style="font-size: 18px">学科 12時間</span></div><div style="flex: 7 1 0; min-width: 0; background: {GOLD}; color: {NAVY}; padding: 18px 6px"><span style="font-size: 18px">実技 7時間</span></div></div><p style="margin: 0; font-size: 16px">合計19時間を、3日間で受講します。</p></div>'''
def row(k,v): return f'<div style="display: flex; gap: 12px; padding: 10px 0; border-top: 1px solid {LINE}; font-size: 16px; line-height: 1.6"><dt style="flex: none; width: 5em; font-weight: 700; color: {NAVY}">{k}</dt><dd style="margin: 0; min-width: 0">{v}</dd></div>'
TAMA='''<svg viewBox="0 0 160 100" width="176" height="110" role="img" aria-label="玉掛けのイラスト" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M80 2v14"/><path d="M72 16h16v9h-16z"/><path d="M80 25v9a8 8 0 1 0 8 8"/><path d="M78 50L40 74M82 50l38 24"/><path d="M32 74h96v20h-96z"/><path d="M32 84h96" stroke-width="1.5"/></svg>'''
CRANE='''<svg viewBox="0 0 160 100" width="176" height="110" role="img" aria-label="小型移動式クレーンのイラスト" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 78V58l6-14h20v34"/><path d="M18 48h14v10h-18"/><path d="M36 64h106v14H10"/><circle cx="26" cy="86" r="7"/><circle cx="104" cy="86" r="7"/><circle cx="124" cy="86" r="7"/><path d="M44 64v-12h14v12"/><path d="M50 52L138 10"/><path d="M50 58L136 18" stroke-width="2"/><path d="M138 10v34"/><path d="M134 44h8v6a4 4 0 1 1-4 4"/></svg>'''

CS=[]
SUB={'tama':'19時間・26,000円','crane':'16時間・20時間／45,000円〜'}
def course(t,st,on,d,rows,link,icon=''):
    k='tama' if icon==TAMA else 'crane'
    CS.append((k,t,st,d,rows,link,icon,SUB[k])); return ''
def _old_course(t,st,on,d,rows,link,icon=''):
    c=f'background: {GOLD}; color: {NAVY}' if on else f'background: #E3E8EF; color: {INK}'
    return f'<article style="background: #FFFFFF; border: 1px solid {LINE}; border-top: 6px solid {NAVY}; border-radius: 6px; padding: 22px 20px; display: flex; flex-direction: column; gap: 14px"><div style="background: {NAVY}; border-radius: 4px; height: 130px; display: flex; align-items: center; justify-content: center">{icon}</div><span style="{c}; align-self: flex-start; font-size: 14px; font-weight: 700; padding: 4px 12px; border-radius: 4px">{st}</span><h3 style="margin: 0; font-size: 21px; line-height: 1.5; font-weight: 900; color: {NAVY}; word-break: auto-phrase">{t}</h3><p style="margin: 0; font-size: 16px; line-height: 1.8">{d}</p><dl style="margin: 0">'+''.join(row(*x) for x in rows)+f'</dl><div style="margin-top: auto; display: flex; flex-direction: column; gap: 12px">'+'<sc-if value="{{mitei}}" hint-placeholder-val="{{ false }}"><p style="margin: 0; background: #FFF3CF; border-radius: 6px; padding: 12px 16px; font-size: 16px; line-height: 1.7; font-weight: 700"><span style="display: inline-block">次回の日程は、決まり次第</span><span style="display: inline-block">このページとブログでお知らせします。</span></p></sc-if>'+f'{link}</div></article>'
cards=course('玉掛け技能講習','開講中',True,'クレーンなどで荷をつるときの、ワイヤロープの掛け外しができる資格です。<br>つり上げ荷重の制限はありません。',[('受講料','26,000円<br>（テキスト代・税込）'),('時間','19時間・3日間<br>（学科12時間・実技7時間）'),('受講資格','18歳未満の方も受講できます。修了証は18歳になってからお渡しします'),('外国籍の方','日本語理解度チェックテストに合格すると受講できます。母国語の補助教材つきのコースもあります。<a href="Gaikoku.dc.html" style="color: #14407C; font-weight: 700; display: inline-block">外国籍の方の受講について</a>')],btn('日程を見て申し込む','Yoyaku.dc.html'),TAMA)
cards+=course('<span style="display: inline-block">小型移動式クレーン</span><span style="display: inline-block">運転技能講習</span>','令和9年 開講予定',True,'つり上げ荷重1トン以上5トン未満の移動式クレーンを運転できる資格です（道路上の走行を除く）。',[('開講','令和9年の予定'),('標準コース','20時間・58,000円<br>（テキスト代・税込）'),('資格をお持ちの方','16時間・45,000円<br>（テキスト代・税込）<br>玉掛け・床上操作式クレーンの修了証か、クレーンなどの運転士免許が必要です')],btn('日程を見て申し込む','Yoyaku.dc.html'),CRANE)
exec(open(ROOT+'course_part.py').read())
body+=sec('course',h2('講習コース','取りたい資格を選んでください。')+f'<div style="display: flex; flex-direction: column; gap: 18px">{cards}</div><div class="photos">{slot("jun","実技講習のようす")}{slot("gakka","学科講習のようす")}</div>',PALE)
ST={'空きあり':('#DDF0E3','#14532D'),'残りわずか':('#FDE9C4','#7A3E00'),'満員':('#E3E8EF','#4A5463')}
def month(m,a,b,st): return f'<li style="display: flex; align-items: center; gap: 8px 12px; min-height: 64px; padding: 8px 20px; box-sizing: border-box; border-bottom: 1px solid {LINE}"><span style="flex: none; width: 2.8em; font-size: 20px; font-weight: 900; color: {NAVY}">{m}</span><span style="flex: 1; min-width: 0; font-size: 17px; line-height: 1.5; font-weight: 700"><span style="display: inline-block">{a}〜</span><span style="display: inline-block">{b}</span></span><span style="flex: none; background: {ST[st][0]}; color: {ST[st][1]}; font-size: 15px; font-weight: 700; padding: 6px 12px; border-radius: 4px">{st}</span></li>'
def sched(t,sub,ms): return f'<div class="sch" style="display: flex; border: 1px solid {LINE}; border-radius: 6px; overflow: hidden"><div style="flex: 1 1 0; background: {NAVY}; color: #FFFFFF; padding: 18px 20px; display: flex; flex-direction: column; justify-content: center; gap: 4px"><h3 style="margin: 0; font-size: 20px; line-height: 1.5; font-weight: 900">{t}</h3><p style="margin: 0; font-size: 15px">{sub}</p></div><ul style="flex: 2 1 0; min-width: 0; list-style: none; margin: 0 0 -1px; padding: 0; display: grid">'+''.join(month(*x) for x in ms)+'</ul></div>'
schedule=sched('玉掛け技能講習','19時間・3日間',[('1月','19日（火）','21日（木）','満員'),('2月','16日（火）','18日（木）','残りわずか'),('3月','16日（火）','18日（木）','空きあり')])+sched('<span style="display: inline-block">小型移動式クレーン</span><span style="display: inline-block">運転技能講習</span>','20時間・16時間',[('4月','20日（火）','22日（木）','残りわずか'),('5月','18日（火）','20日（木）','空きあり')])
body+=sec('flow',h2('受講までの流れ')+f'<ol style="list-style: none; margin: 0; padding: 0; border-top: 1px solid {LINE}">'+step(1,'コースと日程を選ぶ','<a href="Yoyaku.dc.html" style="color: #14407C; font-weight: 700">申し込みページ</a>でコースを選択すると、日程と空き状況が表示されます。ご不明な点があれば、お電話（072-292-6149）でもご予約いただけます。')+step(2,'申し込む（受講開始日の1週間前まで）','Webフォームの場合は、必要事項の入力と証明写真の選択でお申し込みいただけます。申込書の郵送は不要です。<br>紙の申込書をご利用の方は、証明写真を添えて、受講開始日の1週間前までに届くよう郵送してください。')+step(3,'受講料を振り込む','受講開始日の1週間前までにお振り込みください（振込手数料はお客様のご負担となります）。ご入金の確認をもって受付完了となります。')+step(4,'受講案内が届く','ご入金の確認後にお送りします。講習の時間や持ち物を記載していますので、受講開始日までにご確認ください。')+step(5,'受講する','決められた日数で、学科と実技を受講していただきます。修了された方には、最終日に修了証をお渡しします。<br>当日は本人確認書類（運転免許証、マイナンバーカード、パスポート、在留カードなど）をお持ちください。')+'</ol>'+f'<div id="download" style="background: #FFFFFF; border: 2px solid {NAVY}; border-radius: 6px; padding: 24px; display: flex; flex-wrap: wrap; gap: 18px 28px; align-items: center; justify-content: space-between"><div style="flex: 1 1 300px; min-width: 0"><h3 style="margin: 0; font-size: 21px; font-weight: 900; color: {NAVY}">申込書・Webフォーム</h3><p style="margin: 6px 0 0; font-size: 16px; line-height: 1.7">Webでは、日程を選んでそのままお申し込みいただけます。紙の申込書をご利用の方は、先にお電話で空き状況をご確認ください。</p></div><div class="btns" style="display: flex; flex-wrap: wrap; gap: 12px">{btn("Webで申し込む","Yoyaku.dc.html")}{btn("紙の申込書（PDF）","Moushikomi.dc.html",False)}</div></div>',PALE)
body+=sec('subsidy',f'<div style="display: flex; flex-wrap: wrap; gap: 24px 48px"><div style="flex: 0 1 340px; min-width: 0">{h2("助成金について","従業員に受講させる<br>中小建設事業主の方が対象です。")}</div><div style="flex: 1 1 600px; min-width: 0; font-size: 16px; line-height: 1.9"><p style="margin: 0">受講料を会社が負担し、講習中も賃金を支払うことなどが条件です。<br>条件は年度によって変わるため、最新の内容は厚生労働省のホームページでご確認ください。</p><p style="margin: 14px 0 0"><a href="Joseikin.dc.html" style="{L}; display: inline-block; padding: 10px 0">助成金の条件・手続きを詳しく見る</a></p></div></div>').replace('padding: clamp(44px, 5vw, 60px) 0','padding: clamp(36px, 4vw, 44px) 0',1)
body+=sec('faq',h2('よくある質問')+f'<div class="qa">'+faq('まったくの未経験でも大丈夫ですか？','大丈夫です。未経験の方にもわかりやすい教材を使い、現役の技術者が現場で役立つ技術と知識を教えます。')+faq('女性も受講できますか？','受講できます。公共交通機関でお越しの女性の方には、ヘルメットなどの貸し出しもあります。')+faq('駐車場はありますか？','あります。開始時刻を過ぎると受講できないため、時間に余裕を持ってお越しください。')+faq('申し込みと支払いの締切はいつですか？','お申し込み、受講料のお振り込みとも、受講開始日の1週間前までです。紙の申込書は、受講開始日の1週間前までに届くよう郵送してください。助成金をご利用の方も同様です。')+faq('申し込んだあとにキャンセルできますか？','お客様の都合によるキャンセルの場合、受講料は返金できません。日程をよくご確認のうえ、お申し込みください。')+faq('18歳未満でも受講できますか？','受講できます。ただし、修了証をお渡しするのは18歳になってからです。')+faq('修了試験に合格できなかった場合はどうなりますか？','次のどちらかに当てはまる方は、ご希望により補講と追試（再試験）を1回に限り受けていただけます。<br>・学科試験が不合格で、全科目の総得点が40％以上の方<br>・学科試験は合格し、実技試験が不合格の方<br>学科は、1時間以上の補講のあと、または不合格となった翌日から2か月以内に開催する講習で該当科目を受講し直したあとに、再度試験を行います（どちらの方法かは当センターが決めます）。実技は、当日または指定日に1時間以上の補講のあと、再度試験を行います。<br>玉掛け・小型移動式クレーンとも同じです。')+faq('補講・追試の料金はいくらですか？','補講は、学科1時間3,300円、実技1時間4,400円です。追試は、学科・実技とも1回3,300円です（いずれも税込）。<br>修了証の交付手数料を含み、教材費は含みません。補講・追試を行う日までに、お振り込みまたは現金でお支払いください。')+faq('修了証はいつもらえますか？','講習の最終日にお渡しします。18歳未満の方は、18歳になってからのお渡しです。')+faq('修了証をなくしました。再発行できますか？','当センターで発行した修了証は再発行できます。まずお電話でお問い合わせください。')+faq('住所や氏名が変わりました。書き換えは必要ですか？','住所の変更だけなら不要です。氏名が変わった場合は書き換えが必要ですので、ご連絡ください。')+'</div>',PALE)
posts=[('11/26','玉掛け技能講習の流れ','玉掛け技能講習の流れ','b1'),('11/6','11月受講者募集中です','11月受講者募集中です','gaikan'),('10/15','ウェルカムボードのデザインを変更しました','ウェルカムボードのデザインを変更しました','b3'),('8/24','8月の玉掛け技能講習風景','8月の玉掛け技能講習風景','gakka'),('8/4','7月の玉掛け技能講習風景','7月の玉掛け技能講習風景','jul'),('6/26','6月の玉掛け技能講習風景','6月の玉掛け講習技能風景','jun')]
body+=sec('news',f'<div style="display: flex; flex-wrap: wrap; gap: 8px 24px; align-items: baseline; justify-content: space-between">{h2("お知らせ・講習のようす")}<a href="{B}/blog" style="{L}; font-size: 16px; padding: 10px 0">記事をもっと見る</a></div><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(max(155px, 30%), 1fr)); gap: 20px 14px">'+''.join(f'<a class="card" href="{B}/post/{u}" style="display: block; color: {INK}; border: 1px solid {LINE}; border-radius: 6px; overflow: hidden; background: #FFFFFF">{slot(k,"").replace("border-radius: 6px","border-radius: 0")}<div style="padding: 12px 12px 16px"><p style="margin: 0; font-size: 14px">{d}</p><h3 style="margin: 4px 0 0; font-size: clamp(16px, 1.4vw, 17px); line-height: 1.6; font-weight: 700; color: {NAVY}; text-wrap: balance; word-break: auto-phrase">{t}</h3></div></a>' for d,t,u,k in posts)+'</div>')
body+=sec('access',h2('アクセス・センター概要')+f'<div style="display: flex; flex-wrap: wrap; gap: 28px 40px; align-items: flex-start"><div style="flex: 3 1 460px; min-width: 0">'+table(None,[30,70],[('名称','堺トレーニングセンター'),('所在地','〒590-0152<br>大阪府堺市南区和田2934-4'),('お車','堺ICから車で約10分。駐車場あり'),('バス','泉ヶ丘駅からバスで「伏尾」バス停まで約10分'),('TEL / FAX','072-292-6149 / 072-320-6149'),('登録','大阪労働局長登録教習機関 第164号<br>（有効期限 令和12年7月29日）'),('運営','株式会社大雄工業<br>代表取締役 中西 雄一')],True)+f'</div><div style="flex: 2 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 14px">{slot("gaikan","センターの外観")}{btn("Googleマップで開く","https://www.google.com/maps/search/?api=1&amp;query=大阪府堺市南区和田2934-4",False)}</div></div>',PALE)
body+=f'''<section id="recruit" style="background: #FFFFFF; padding: clamp(40px, 5vw, 60px) 0"><div style="{W}; display: flex; flex-wrap: wrap; gap: 20px 40px; align-items: center; justify-content: space-between"><div style="flex: 1 1 420px; min-width: 0; display: flex; flex-direction: column; gap: 10px">{h2("講師・指導員、大募集。")}<p style="margin: 0; max-width: 44em; font-size: 16px; line-height: 1.9">現場で身につけた技術と安全の知識を、これから資格を取る人に教えませんか。仕事の内容や条件は、お気軽にお問い合わせください。</p></div><div class="btns" style="display: flex">{btn("求人に応募・問い合わせる","ToiawaseKyujin.dc.html",False)}</div></div></section>'''
body+=f'''<section id="contact" style="background: {PALE}; color: {INK}; border-top: 1px solid {LINE}; padding: 28px 0"><div style="{W}; display: flex; flex-wrap: wrap; gap: 14px 32px; align-items: center; justify-content: space-between"><div style="flex: 1 1 420px; min-width: 0"><h2 style="margin: 0; font-size: 18px; line-height: 1.5; font-weight: 700; color: {NAVY}">お問い合わせ</h2><p style="margin: 4px 0 0; font-size: 15px; line-height: 1.7">ご不明な点は、お問い合わせフォームまたはお電話（<a href="tel:0722926149" style="color: {INK}">072-292-6149</a>）にてお気軽にお問い合わせください。</p></div><div class="btns" style="display: flex">{btn('お問い合わせフォーム','Toiawase.dc.html',False)}</div></div></section>
</main><footer style="background: #0C1B34; color: #FFFFFF; padding: 32px 0"><div style="{W}; display: flex; flex-wrap: wrap; gap: 12px 32px; justify-content: space-between; font-size: 14px; line-height: 1.8"><div>堺トレーニングセンター（運営：株式会社大雄工業）<br>〒590-0152 大阪府堺市南区和田2934-4<br>TEL <a href="tel:0722926149" style="color: #FFFFFF; font-weight: 700">072-292-6149</a></div><div><a href="https://www.daiyuindustry.jp/" target="_blank" rel="noopener" style="display: inline-block; background: #FFFFFF; border-radius: 6px; padding: 10px 14px; line-height: 0"><img src="/_blob/47cfedf6d37f2fb85b03eaeb5454e248" alt="株式会社大雄工業のサイトへ" width="282" height="44" style="display: block; width: 282px; max-width: 100%; height: auto"></a><div style="margin-top: 8px">© 堺トレーニングセンター</div></div></div></footer>
<div class="sp" style="position: sticky; bottom: 0; z-index: 5; gap: 1px; background: #FFFFFF; border-top: 1px solid #FFFFFF"><a href="Toiawase.dc.html" style="flex: 1; min-height: 60px; display: flex; align-items: center; justify-content: center; background: {NAVY}; color: #FFFFFF; font-size: 17px; font-weight: 700; text-decoration: none">お問い合わせ</a><a href="Yoyaku.dc.html" style="flex: 1; min-height: 60px; display: flex; align-items: center; justify-content: center; background: {GOLD}; color: {NAVY}; font-size: 17px; font-weight: 700; text-decoration: none">受講を申し込む</a></div></div>'''
def page(title,b,w,h):
    return f'''<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;700;900&amp;display=swap">
<style>
body{{margin:0}}
a{{color:#14407C}}a:hover{{opacity:.8}}
.t{{border-collapse:separate;border-spacing:0;overflow:clip;border-top:2px solid #14407C;background:#fff}}
#top{{container-type:inline-size}}
.sp{{display:none}}
.photos{{display:grid;grid-template-columns:1fr 1fr;gap:18px}}
.photos>img{{aspect-ratio:2.16!important}}
.qa{{display:grid;grid-template-columns:1fr 1fr;gap:0 40px;align-items:start}}
.qa summary{{display:flex;gap:12px;align-items:baseline;list-style:none}}
.qa summary::-webkit-details-marker,.menu summary::-webkit-details-marker{{display:none}}
.qa summary::before{{content:"Q";font-weight:900;font-size:20px;color:#14407C}}
.qa summary::after{{content:"＋";margin-left:auto;font-size:20px}}
.qa details[open] summary::after{{content:"−"}}
.menu summary{{list-style:none}}
.card{{text-decoration:none}}
.card:hover h3{{text-decoration:underline}}
@container (max-width:640px){{
.pc{{display:none!important}}
.sp{{display:flex}}
.btns{{width:100%}}
.btns>a{{flex:1 1 100%}}
.photos{{gap:14px}}
.photos>img{{aspect-ratio:4/3!important}}
.qa{{grid-template-columns:1fr}}
.term{{flex-direction:column;gap:0!important}}
.sch{{flex-direction:column}}
.head{{flex-wrap:nowrap!important}}
.kousei{{flex-direction:column}}
.kousei>span{{align-self:center!important;line-height:1}}
.kousei>div{{flex:0 0 auto!important}}
}}
</style>
</helmet>
{b}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"mitei":{{"editor":"boolean","default":false}},"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
constructor(p) {{ super(p); this.state = {{ c: 'tama' }}; }}
renderVals() {{
const v = {{ mitei: !!this.props.mitei }};
['tama', 'crane'].forEach((k) => {{ const on = this.state.c === k; v['sel_' + k] = on; v['is_' + k] = on; v['bg_' + k] = on ? '#14407C' : '#FFFFFF'; v['fg_' + k] = on ? '#FFFFFF' : '#14407C'; v['pick_' + k] = () => this.setState({{ c: k }}); }});
return v;
}}
}}
</script>
</body>
</html>'''
import sys
# 講師紹介ページ
head=body[:body.index('<main>')+6]; tail=body[body.index('<section id="contact"'):]
def home(x): return x.replace('href="#','href="Main.dc.html" data-to="')
import re as _re
head=_re.sub(r' data-to="[^"]*"','',home(head)); tail=_re.sub(r' data-to="[^"]*"','',home(tail))
head=head.replace('href="Teacher.dc.html" style="color: #FFFFFF','href="Teacher.dc.html" aria-current="page" style="box-shadow: inset 0 -4px 0 '+GOLD+'; color: #FFFFFF')
prof=table(None,[28,72],[('所属','株式会社大雄工業 代表取締役'),('業歴','建設業（2006年からこの道一筋）'),('得意な重機','バックホウ、クローラー杭打機'),('保有資格','1級土木施工管理技士、1級建築施工管理技士、車両系建設機械、移動式クレーン、玉掛け、職長・安全衛生責任者 ほか'),('趣味','トライアスロン')],True)
tbody=head+f'''<section style="background: {PALE}; padding: clamp(28px, 4vw, 44px) 0"><div style="{W}"><a href="Main.dc.html" style="{L}; display: inline-block; padding: 10px 0; font-size: 15px">ホームに戻る</a><h1 style="margin: 4px 0 0; font-size: clamp(28px, 4vw, 40px); line-height: 1.4; font-weight: 900; color: {NAVY}">講師紹介</h1><p style="margin: 6px 0 0; font-size: 17px; line-height: 1.8">現役の技術者が教えます。わからないことは、何でも気軽に質問してください。</p></div></section>
<section style="background: #FFFFFF; padding: clamp(40px, 5vw, 64px) 0"><div style="{W}; display: flex; flex-wrap: wrap; gap: 28px 48px; align-items: flex-start"><div style="flex: 1 1 280px; max-width: 400px; min-width: 0">{slot("nakanishi","講師の中西雄一","4 / 5").replace("radius: 6px","radius: 18px")}</div><div style="flex: 2 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 24px"><div><p style="margin: 0; font-size: 16px; font-weight: 700">講師</p><h2 style="margin: 2px 0 0; font-size: clamp(26px, 3vw, 34px); line-height: 1.4; font-weight: 900; color: {NAVY}">中西 雄一</h2></div><p style="margin: 0; font-size: 18px; line-height: 2; max-width: 36em">キャッチフレーズは「操縦席からあなたの物語が始まる」と名付けました。受講生にとって、ワクワクするような物語になることを願っています。</p>{prof}</div></div></section>'''+tail
H,HS=int(sys.argv[1]),int(sys.argv[2])
open('Main.dc.html','w').write(page('堺トレーニングセンター トップページ',body,1280,H))
open('Phone.dc.html','w').write(page('スマホ表示','<div style="width: 100%"><dc-import name="Main" hint-size="100%,10400px"></dc-import></div>',390,HS))
exec(open(ROOT+'gaikoku_part.py').read())
exec(open(ROOT+'moushikomi_part.py').read())
exec(open(ROOT+'joseikin_part.py').read())
exec(open(ROOT+'toiawase_part.py').read())
HT,HTS=1293,2115
open('Teacher.dc.html','w').write(page('講師紹介',tbody,1280,HT))
open('TeacherPhone.dc.html','w').write(page('講師紹介 スマホ表示','<div style="width: 100%"><dc-import name="Teacher" hint-size="100%,1500px"></dc-import></div>',390,HTS))
json.dump({"v":3,"createdOnFiles":{"v":1,"at":datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')},"title":"堺トレーニングセンター 新ホームページ案","launch":{"view":"canvas"},"pages":[],"boards":{"Main.dc.html":{"x":0,"y":0,"w":1280,"h":H,"title":"パソコン表示","expand":"fill","is_interactive":True},"Phone.dc.html":{"x":1360,"y":0,"w":390,"h":HS,"title":"スマホ表示","expand":"fill","is_interactive":True}},"order":["Main.dc.html","Phone.dc.html"],"notes":{},"designSystems":[]},open('/tmp/build_canvas.json','w'),ensure_ascii=False)
