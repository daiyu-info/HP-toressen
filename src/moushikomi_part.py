# 受講申込書ページ（build.py から読み込む）
mhead=head.replace(' aria-current="page" style="box-shadow: inset 0 -4px 0 '+GOLD+'; color: #FFFFFF',' style="color: #FFFFFF')
PDF={'tama':'/_blob/054760de74944d64a35bd991574fd9d2','c20':'/_blob/46d1da0f8b3cee9d39b15746d58d6ee9','c16':'/_blob/317ab5fdfdac25935f2231a2a794878a'}
DOC='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" style="flex: none"><path d="M12 5h17l8 8v30H12zM29 5v8h8M24 20v13M18 28l6 6 6-6"/></svg>'
PIMG={'tama':['9d354a080219a9190de54473f15afaf8'],'c20':['0e33c3212bef54285f57b5b6faf8562a'],'c16':['c14fce18c00dd7ebe10ac8b71a2b8875','983689af68a0fa69fde71c7738022dd5']}
def pdfbtn(k,label='申込書（PDF）'):
    return f'<button type="button" onClick="{{{{pv_{k}}}}}" aria-expanded="{{{{op_{k}}}}}" style="font: inherit; cursor: pointer; background: {NAVY}; color: #FFFFFF; border: 2px solid {NAVY}; display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 22px; box-sizing: border-box; border-radius: 4px; font-size: 17px; font-weight: 700; text-decoration: none; white-space: nowrap">{DOC}{label}</button>'
def prev(k):
    imgs=''.join(f'<img src="/_blob/{i}" alt="申込書の見本 {n+1}枚目" style="display: block; width: 100%; max-width: 640px; height: auto; border: 1px solid {LINE}; background: #FFFFFF">' for n,i in enumerate(PIMG[k]))
    return f'<sc-if value="{{{{op_{k}}}}}" hint-placeholder-val="{{{{ false }}}}"><div style="flex: 1 1 100%; background: {PALE}; border-radius: 6px; padding: 16px; display: flex; flex-direction: column; gap: 12px; align-items: flex-start"><p style="margin: 0; font-size: 15px; line-height: 1.7">見本では、ここに申込書を表示しています。本番のHPでは、押すとPDFが開いて印刷できます。</p>{imgs}</div></sc-if>'
def prow(name,spec,k,note=''):
    n=f'<span style="font-size: 15px; line-height: 1.6">{note}</span>' if note else ''
    return f'<li style="display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; justify-content: space-between; padding: 18px 0; border-top: 1px solid {LINE}"><div style="flex: 1 1 280px; min-width: 0; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 18px; font-weight: 900; color: {NAVY}">{name}</span><span style="font-size: 16px">{spec}</span>{n}</div><div class="btns" style="display: flex">{pdfbtn(k)}</div>'+prev(k)+'</li>'
def pcourse(title,badge,rows):
    b=f'<span style="background: {GOLD}; color: {NAVY}; font-size: 14px; font-weight: 700; padding: 4px 10px; border-radius: 4px; white-space: nowrap">{badge}</span>' if badge else ''
    return f'<div style="background: #FFFFFF; border: 1px solid {LINE}; border-top: 6px solid {NAVY}; border-radius: 6px; padding: 20px 22px 4px"><div style="display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; padding-bottom: 14px"><h3 style="margin: 0; font-size: 22px; line-height: 1.5; font-weight: 900; color: {NAVY}">{title}</h3>{b}</div><ul style="list-style: none; margin: 0; padding: 0">{rows}</ul></div>'

mbody=mhead+f'''<section style="background: {PALE}; padding: clamp(28px, 4vw, 44px) 0"><div style="{W}; display: flex; flex-direction: column; gap: 14px"><a href="Main.dc.html" style="{L}; align-self: flex-start; padding: 10px 0; font-size: 15px">ホームに戻る</a><h1 style="margin: 0; font-size: clamp(28px, 4vw, 40px); line-height: 1.4; font-weight: 900; color: {NAVY}">受講申込書</h1><p style="margin: 0; max-width: 46em; font-size: 17px; line-height: 1.8">紙の申込書で申し込む方は、ここから印刷してください。<br>Webなら日程を選んでそのまま入力でき、申込書の郵送も要りません。</p><div class="btns" style="display: flex">{btn("Webで申し込む","Yoyaku.dc.html")}</div></div></section>'''
mbody+=sec('m-dl',h2('申込書をダウンロード','受けるコースの申込書を選んでください。<br>コースの内容は、<a href="Main.dc.html" style="'+L+'">トップページの「講習コース」</a>で確認できます。')
 +pcourse('玉掛け技能講習','',prow('標準コース','19時間・26,000円（テキスト代・税込）','tama'))
 +pcourse('小型移動式クレーン運転技能講習','令和9年 開講予定',prow('標準コース','20時間・58,000円（テキスト代・税込）','c20')+prow('資格をお持ちの方','16時間・45,000円（テキスト代・税込）','c16','申込書が2枚（A・B）あります。両方を印刷してください。'))
 +f'<p style="margin: 0; font-size: 16px; line-height: 1.8">外国人向けコースの申込書は、日本語理解度チェックテストの日にお渡しします。くわしくは<a href="Gaikoku.dc.html" style="{L}; display: inline-block">外国籍の方の受講について</a>をご覧ください。</p>')
mbody+=sec('m-flow',h2('紙で申し込むときの流れ')+f'<ol style="list-style: none; margin: 0; padding: 0; border-top: 1px solid {LINE}">'
 +step(1,'お電話で空きを確認する','お申し込みの行き違いを防ぐため、申込書を送る前にお電話（<a href="tel:0722926149" style="'+L+'">072-292-6149</a>）で、ご希望の日程に空きがあるかご確認ください。')
 +step(2,'申込書に記入する','黒のボールペンで記入し、証明写真（縦30mm×横24mm、裏に氏名を記入）を1枚用意してください。')
 +step(3,'郵送する（受講開始日の1週間前までに届くように）','〒590-0152 大阪府堺市南区和田2934-4　堺トレーニングセンター 宛')
 +step(4,'受講料を振り込む（受講開始日の1週間前まで）','関西みらい銀行 深井支店（普通）0119776　カ）ダイユウコウギョウ<br>振込手数料はお客様のご負担です。振込先は申込書にも書いてあります。')
 +'</ol>',PALE)
mbody+=tail
HM,HMS=2173,3023
_mp=page('受講申込書',mbody,1280,HM)
_a=_mp.index('class Component extends DCLogic {'); _b=_mp.index('</script>',_a)
_mp=_mp[:_a]+'''class Component extends DCLogic {
constructor(p) { super(p); this.state = { o: '' }; }
renderVals() {
const v = {};
['tama', 'c20', 'c16'].forEach((k) => { v['op_' + k] = this.state.o === k; v['pv_' + k] = () => this.setState({ o: this.state.o === k ? '' : k }); });
return v;
}
}
'''+_mp[_b:]
open('Moushikomi.dc.html','w').write(_mp)
open('MoushikomiPhone.dc.html','w').write(page('受講申込書 スマホ表示','<div style="width: 100%"><dc-import name="Moushikomi" hint-size="100%,3023px"></dc-import></div>',390,HMS))
