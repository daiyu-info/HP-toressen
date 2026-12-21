# 助成金ページ（build.py から読み込む）
jhead=head.replace(' aria-current="page" style="box-shadow: inset 0 -4px 0 '+GOLD+'; color: #FFFFFF',' style="color: #FFFFFF')
jhead=jhead.replace('href="Joseikin.dc.html" style="color: #FFFFFF','href="Joseikin.dc.html" aria-current="page" style="box-shadow: inset 0 -4px 0 '+GOLD+'; color: #FFFFFF')
MHLW='https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000201717_00006.html'
def party(t,dark=False):
    c=f'background: {NAVY}; color: #FFFFFF' if dark else f'background: #FFFFFF; color: {NAVY}; border: 1px solid {NAVY}'
    return f'<span style="{c}; font-size: 14px; font-weight: 700; padding: 4px 10px; border-radius: 4px; white-space: nowrap">{t}</span>'
ARROW='<svg aria-label="から" role="img" width="22" height="14" viewBox="0 0 22 14" style="flex: none"><path d="M1 7h18M13 1l6 6-6 6" fill="none" stroke="#14407C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def jstep(n,t,frm,to,d=''):
    dd=f'<p style="margin: 0; font-size: 16px; line-height: 1.8">{d}</p>' if d else ''
    return f'<li style="display: flex; gap: 18px; padding: 20px 0; border-bottom: 1px solid {LINE}"><span style="flex: none; width: 44px; height: 44px; border-radius: 50%; background: {NAVY}; color: #FFFFFF; font-size: 20px; font-weight: 900; display: flex; align-items: center; justify-content: center">{n}</span><div style="display: flex; flex-direction: column; gap: 8px; min-width: 0"><h3 style="margin: 0; font-size: 19px; font-weight: 900; color: {NAVY}">{t}</h3><div style="display: flex; flex-wrap: wrap; gap: 6px 8px; align-items: center">{party(frm,frm=="堺トレーニングセンター")}{ARROW}{party(to,to=="堺トレーニングセンター")}</div>{dd}</div></li>'
cond=''.join(f'<li style="display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid {LINE}; font-size: 16px; line-height: 1.7"><span style="flex: none; font-weight: 900; color: {NAVY}">{m}</span><span>{t}</span></li>' for m,t in [('①','「建設業の雇用保険料率」の適用を受ける建設業の事業主'),('②','従業員の人数が300人以下または資本金3億円以下の事業主'),('③','受講料を事業者負担とする事'),('④','受講生が雇用保険被保険者である事'),('⑤','受講生に受講期間中に賃金を支払う事')])
NOTE=f'<p style="margin: 0; font-size: 15px; line-height: 1.8">※年度によって変更になる場合が御座います。詳しくは<a href="{MHLW}" target="_blank" rel="noopener" style="{L}">厚生労働省ホームページ</a>をご確認下さい。</p>'
box=lambda t:f'<div style="flex: 1 1 180px; min-width: 0; background: {NAVY}; color: #FFFFFF; border-radius: 6px; padding: 22px 12px; text-align: center; font-size: 20px; font-weight: 900; letter-spacing: 0.06em">{t}</div>'
op=lambda t:f'<span aria-hidden="true" style="flex: none; font-size: 32px; font-weight: 900; color: {NAVY}; align-self: center">{t}</span>'

jbody=jhead+f'''<section style="background: {PALE}; padding: clamp(28px, 4vw, 44px) 0"><div style="{W}; display: flex; flex-direction: column; gap: 10px"><a href="Main.dc.html" style="{L}; align-self: flex-start; padding: 10px 0; font-size: 15px">ホームに戻る</a><h1 style="margin: 0; font-size: clamp(28px, 4vw, 40px); line-height: 1.4; font-weight: 900; color: {NAVY}">助成金について</h1><p style="margin: 0; max-width: 46em; font-size: 17px; line-height: 1.8">ご利用可能な助成金制度があります。<br>お客様が助成金対象かどうかご確認の上、活用してください。</p></div></section>'''
jbody+=sec('j-cond',h2('受給対象となる条件','下記の条件を満たしている「中小建設事業主」')+f'<ul style="list-style: none; margin: 0; padding: 0; border-top: 1px solid {LINE}">{cond}</ul>'+NOTE)
jbody+=sec('j-flow',h2('申込み・手続き方法','助成金の申請は、受講者を雇用している事業者様が行います。')+f'<ol style="list-style: none; margin: 0; padding: 0; border-top: 1px solid {LINE}">'
 +jstep(1,'受講申込書を提出','助成金申請事業者','堺トレーニングセンター','受講申込書の「助成金利用」の確認項目に○をつけて、講習の1週間前までにお申し込みください。')
 +jstep(2,'申請時に必要な書類をお渡し','堺トレーニングセンター','助成金申請事業者','受講後、後日郵送にてお渡しします。')
 +jstep(3,'申請書類を提出','助成金申請事業者','大阪労働局（厚生労働省）')
 +jstep(4,'助成金の振込','大阪労働局（厚生労働省）','助成金申請事業者')
 +'</ol>',PALE)
jbody+=sec('j-kousei',h2('助成金の構成')+f'<div class="kousei" style="display: flex; flex-wrap: wrap; gap: 12px 16px; align-items: stretch">{box("経費 助成金")}{op("＋")}{box("賃金 助成金")}{op("＝")}{box("合計 助成金")}</div>'+NOTE)
jbody+=tail
HJ,HJS=2307,3011
open('Joseikin.dc.html','w').write(page('助成金について',jbody,1280,HJ))
open('JoseikinPhone.dc.html','w').write(page('助成金について スマホ表示',f'<div style="width: 100%"><dc-import name="Joseikin" hint-size="100%,{HJS}px"></dc-import></div>',390,HJS))
