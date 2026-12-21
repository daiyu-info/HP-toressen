# お問い合わせページ（build.py から読み込む）
thead=head.replace(' aria-current="page" style="box-shadow: inset 0 -4px 0 '+GOLD+'; color: #FFFFFF',' style="color: #FFFFFF')
_N,_G,_I,_L,_P=NAVY,GOLD,INK,LINE,PALE
_B='min-height: 52px; padding: 0 26px; border-radius: 4px; font: inherit; font-size: 17px; font-weight: 700; cursor: pointer'
_pri=f'{_B}; background: {_G}; color: {_N}; border: 2px solid {_G}'
_sec=f'{_B}; background: #FFFFFF; color: {_N}; border: 2px solid {_N}'
_inp=f'font: inherit; font-size: 17px; min-height: 50px; padding: 0 12px; border: 1px solid #7C8AA0; border-radius: 4px; width: 100%; box-sizing: border-box; background: #FFFFFF; color: {_I}'
_R='<span style="font-size: 14px; background: #A3281E; color: #FFFFFF; padding: 1px 8px; border-radius: 3px">必須</span>'
_O='<span style="font-size: 14px; background: #E3E8EF; padding: 1px 8px; border-radius: 3px">任意</span>'
TKEYS=[]
def _lab(t,id,req): return f'<label for="t_{id}" style="font-size: 16px; font-weight: 700; display: flex; flex-wrap: wrap; gap: 8px; align-items: center">{t}{_R if req is True else (_O if req is False else req)}</label>'
def _box(h,span=False): return f'<div style="display: flex; flex-direction: column; gap: 6px{"; grid-column: 1 / -1" if span else ""}">{h}</div>'
def _f(t,id,ph,req=True,typ='text',span=False,mode=''):
    TKEYS.append(id); im=f' inputmode="{mode}"' if mode else ''
    return _box(_lab(t,id,req)+f'<input id="t_{id}" type="{typ}"{im} value="{{{{{id}}}}}" onChange="{{{{set_{id}}}}}" placeholder="{ph}" style="{_inp}">',span)
def _grid(h): return f'<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 18px 20px">{h}</div>'
def _cond(v,h,neg=False): return f'<sc-if value="{{{{{v}}}}}" hint-placeholder-val="{{{{ false }}}}">{h}</sc-if>'
QUALS=['玉掛け','小型移動式クレーン','移動式クレーン運転士','クレーン・デリック運転士','床上操作式クレーン','車両系建設機械（整地・運搬・積込み用及び掘削用）','フォークリフト']
TKEYS.append('kind')
kinds=['講習について','助成金について','求人応募','その他']
kindsel=_box(_lab('お問い合わせの種類','kind',True)+f'<select id="t_kind" value="{{{{kind}}}}" onChange="{{{{set_kind}}}}" style="{_inp}"><option value="">選んでください</option>'+''.join(f'<option value="{k}">{k}</option>' for k in kinds)+'</select>',True)
qbox=''.join(f'<label style="display: flex; gap: 10px; align-items: flex-start; font-size: 16px; line-height: 1.6; padding: 4px 0"><input type="checkbox" checked="{{{{q{i}}}}}" onChange="{{{{chk_q{i}}}}}" style="width: 22px; height: 22px; flex: none; margin: 2px 0 0"><span>{q}</span></label>' for i,q in enumerate(QUALS))
kyujin=_cond('isKyujin',f'<div style="grid-column: 1 / -1; background: {_P}; border-radius: 6px; padding: 18px 18px 20px; display: flex; flex-direction: column; gap: 16px"><h3 style="margin: 0; font-size: 19px; font-weight: 900; color: {_N}">求人応募の方へ</h3>'
 +_grid(_f('年齢','age','例：45',True,mode='numeric')+_f('実務経験の年数','years','例：20年',False))
 +f'<fieldset style="margin: 0; padding: 0; border: none; display: flex; flex-direction: column; gap: 6px"><legend style="font-size: 16px; font-weight: 700; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 0 0 6px">保有資格（あてはまるものすべて）{_R}</legend><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 0 20px">{qbox}</div></fieldset>'
 +_f('その他の資格','other','例：大型特殊免許、1級土木施工管理技士',False,span=True)+'</div>')
TKEYS.append('body')
bodyf=_box(f'<label for="t_body" style="font-size: 16px; font-weight: 700; display: flex; flex-wrap: wrap; gap: 8px; align-items: center">お問い合わせ内容{_cond("bodyReq",_R)}{_cond("isKyujin",_O)}</label><textarea id="t_body" rows="6" value="{{{{body}}}}" onChange="{{{{set_body}}}}" placeholder="ご質問やご相談の内容をご記入ください" style="{_inp}; padding: 12px; min-height: 160px; resize: vertical"></textarea>',True)
agree=f'<label style="display: flex; gap: 12px; align-items: flex-start; font-size: 16px; line-height: 1.7; padding: 6px 0; grid-column: 1 / -1"><input type="checkbox" checked="{{{{agree}}}}" onChange="{{{{chk_agree}}}}" style="width: 24px; height: 24px; flex: none; margin: 2px 0 0"><span>個人情報の取り扱いに同意します {_R}</span></label>'
form=(_grid(kindsel+kyujin+_f('お名前','name','例：堺 太郎')+_f('フリガナ','kana','例：サカイ タロウ',False)+_f('会社名','corp','個人の方は空欄で結構です',False,span=True)
 +_f('電話番号','tel','例：090-0000-0000',typ='tel')+_f('メールアドレス','mail','例：taro@example.com',typ='email')+bodyf+agree)
 +_cond('err',f'<p role="alert" style="margin: 0; color: #A3281E; font-size: 16px; font-weight: 700; line-height: 1.7">{{{{errText}}}}</p>')
 +f'<div><button type="button" onClick="{{{{send}}}}" style="{_pri}">この内容で送信する</button></div>')
done=f'''<div style="display: flex; flex-direction: column; gap: 16px"><h2 style="margin: 0; font-size: clamp(24px, 3vw, 30px); font-weight: 900; color: {_N}">お問い合わせを受け付けました</h2><p style="margin: 0; font-size: 17px; line-height: 1.8">{{{{name}}}} 様、お問い合わせいただきありがとうございます。<br>内容を確認のうえ、担当者よりご連絡いたします。</p><div style="background: {_P}; border-radius: 6px; padding: 16px 20px; font-size: 16px; line-height: 1.8"><strong style="color: {_N}">お問い合わせの種類</strong>：{{{{kind}}}}{_cond('isKyujin','<br><strong style="color: '+_N+'">保有資格</strong>：{{qualText}}')}</div><div><button type="button" onClick="{{{{reset}}}}" style="{_sec}">見本を最初から試す</button></div></div>'''
tobody=thead+f'''<div style="background: #FFF3CF; text-align: center; font-size: 14px; padding: 8px 12px">見本の画面です。入力した内容はどこにも送られません。</div><section style="background: {_P}; padding: clamp(28px, 4vw, 44px) 0"><div style="{W}; display: flex; flex-direction: column; gap: 10px"><a href="Main.dc.html" style="{L}; align-self: flex-start; padding: 10px 0; font-size: 15px">ホームに戻る</a><h1 style="margin: 0; font-size: clamp(28px, 4vw, 40px); line-height: 1.4; font-weight: 900; color: {_N}">お問い合わせ</h1><p style="margin: 0; max-width: 46em; font-size: 17px; line-height: 1.8">ご不明な点は、下のフォームからお問い合わせください。<br>求人への応募も、このフォームから受け付けています。</p></div></section>
<section style="background: #FFFFFF; padding: clamp(36px, 5vw, 56px) 0"><div style="{W}; max-width: 880px; display: flex; flex-direction: column; gap: 22px">{_cond('notSent',form)}{_cond('sent',done)}</div></section>'''+_re.sub(r'<section id="contact".*?</section>','',tail,count=1,flags=_re.S)
JS='''class Component extends DCLogic {
constructor(p) { super(p); this.state = this.blank((p && p.kind) || ''); }
blank(kind) { const o = { kind, sent: false, err: '', agree: false }; KEYS.forEach((k) => { if (k !== 'kind') o[k] = ''; }); QUALS.forEach((q, i) => { o['q' + i] = false; }); return o; }
renderVals() {
const s = this.state, set = (o) => this.setState(o), kyu = s.kind === '求人応募';
const picked = QUALS.filter((q, i) => s['q' + i]).concat(s.other ? [s.other] : []);
const v = { isKyujin: kyu, bodyReq: !kyu, sent: s.sent, notSent: !s.sent, err: !!s.err, errText: s.err, agree: s.agree, qualText: picked.join('、') };
KEYS.forEach((k) => { v[k] = s[k]; v['set_' + k] = (e) => set({ [k]: e.target.value }); });
QUALS.forEach((q, i) => { v['q' + i] = s['q' + i]; v['chk_q' + i] = (e) => set({ ['q' + i]: e.target.checked }); });
v.chk_agree = (e) => set({ agree: e.target.checked });
v.send = () => {
const miss = [];
if (!s.kind) miss.push('お問い合わせの種類');
if (kyu && !s.age) miss.push('年齢');
if (kyu && picked.length === 0) miss.push('保有資格');
[['name', 'お名前'], ['tel', '電話番号'], ['mail', 'メールアドレス']].forEach((x) => { if (!s[x[0]]) miss.push(x[1]); });
if (!kyu && !s.body) miss.push('お問い合わせ内容');
if (!s.agree) miss.push('個人情報の取り扱いへの同意');
if (miss.length) { set({ err: '入力されていない項目があります：' + miss.join('、') }); return; }
set({ sent: true, err: '' });
try { window.scrollTo(0, 0); } catch (e) { /* 見本の表示だけなので何もしない */ }
};
v.reset = () => this.setState(this.blank(this.props.kind || ''));
return v;
}
}
'''
JS='const KEYS = '+json.dumps(list(dict.fromkeys(TKEYS)),ensure_ascii=False)+';\nconst QUALS = '+json.dumps(QUALS,ensure_ascii=False)+';\n'+JS
HTO,HTOS,HTOK=1450,1800,1990
_tp=page('お問い合わせ',tobody,1280,HTO)
_a=_tp.index('class Component extends DCLogic {'); _b=_tp.index('</script>',_a)
_tp=_tp[:_a]+JS+_tp[_b:]
open('Toiawase.dc.html','w').write(_tp)
open('ToiawasePhone.dc.html','w').write(page('お問い合わせ スマホ表示',f'<div style="width: 100%"><dc-import name="Toiawase" hint-size="100%,{HTOS}px"></dc-import></div>',390,HTOS))
open('ToiawaseKyujin.dc.html','w').write(page('お問い合わせ（求人から開いたとき）',f'<div style="width: 100%"><dc-import name="Toiawase" kind="求人応募" hint-size="100%,{HTOK}px"></dc-import></div>',1280,HTOK))
