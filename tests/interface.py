"""Run from the project root after npm run build with Playwright for Python."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import os, threading, tempfile, atexit
from playwright.sync_api import sync_playwright
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
server=ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory="www"))
threading.Thread(target=server.serve_forever,daemon=True).start()
atexit.register(server.shutdown)
s=sync_playwright().start()
atexit.register(s.stop)
b=s.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
atexit.register(b.close)
p=b.new_page(viewport={"width":1400,"height":930})
tmp=tempfile.TemporaryDirectory()
atexit.register(tmp.cleanup)
backup=os.path.join(tmp.name,"backup.json")
p.goto(f"http://127.0.0.1:{server.server_port}/")
errors=[]
p.on("pageerror",lambda e: errors.append(str(e)))
p.set_default_timeout(4300)
p.on('dialog',lambda d:d.accept())
ev=p.evaluate
click=lambda s:p.locator(s).first.click()
p.wait_for_selector(".hero")
ev("""() => {db.dark=true;delete db.theme;db.last=62;db.stars=[4,62];db.notes=[{title:'Algebra',body:'<b>Gauss</b>'}];db.stats[4]={streak:1};db.timer={minutes:25,left:611,end:0};save()}""")
p.reload()
p.wait_for_selector(".hero")
assert ev("timer.ms===611000&&db.stats[4].streak===1&&db.stars[1]===62&&db.notes[0].title==='Algebra'&&db.theme==='dark'")
assert p.locator("header .clock").inner_text()=="10:11"
click("header .pomo")
click("#timerModal .toggle")
active=ev("timer.end")
assert active>0
click("#timerModal .dismiss")
assert not ev("document.querySelector('#timerModal').open")
assert ev("timer.end") == active
p.reload()
p.wait_for_selector(".hero")
assert ev("timer.end")==active
click("header .pomo")
click("#timerModal .toggle")
assert 600000<ev("timer.ms")<611000
p.keyboard.press("Escape")
assert not ev("document.querySelector('#timerModal').open")
click("header .pomo")
p.mouse.click(15,100)
assert not ev("document.querySelector('#timerModal').open")
click("header .pomo")
assert ev("window.back()")=="handled"
assert ev("window.back()")=="exit"
click("main [aria-label=Azzera]")
ev("go('settings')")
p.locator("form input").first.fill("31")
click("form .primary")
assert ev('timer.ms===1860000')
ev('go("home")')
click("header .pomo");click("#timerModal .toggle")
ev("timer.end=Date.now()-1;save()")
p.wait_for_function("timer.phase===1")
assert ev("Object.values(db.mins).reduce((a,b)=>a+b,0)") ==31
assert p.locator("#timerModal .clock").inner_text()=="05:00"
click("#timerModal .toggle")
ev("timer.end=Date.now()-1;save()")
p.reload();p.wait_for_selector(".hero")
assert ev("timer.phase===0&&timer.ms===1860000&&!timer.end&&timer.rounds===1")
assert ev("Object.values(db.mins).reduce((a,b)=>a+b,0)")==31
print("timer, pause, controls, upgrade OK")
click("header [aria-label=Cerca]")
click("dialog[open] [aria-label=Chiudi]")
assert not ev("!!document.querySelector('dialog[open]')")
ev("drill(70)")
p.fill("#answer","1234")
click(".themeToggle")
assert p.input_value("#answer")=="1234"
assert not ev("db.dark")
p.reload()
p.wait_for_selector(".hero")
assert ev("db.theme==='light'")
ev("go('courses')")
assert p.locator("main .card").count()==7
for i,k in enumerate([7,5,4,1]):
 p.locator("main .tabs button").nth(i).click()
 assert p.locator("main .card").count()==k
ev('go("topic",2)')
click(".courseControls button:nth-child(3)")
assert ev('document.querySelector(".formulaFilter select").value')=='3'
p.fill(".formulaFilter input","Rolle")
assert p.locator(".reference").count()==1
click(".reference [data-star]")
click("main .heading button")
assert p.locator(".reference").count()==1
ev("go('settings')")
with p.expect_download() as dl:p.get_by_text('Esporta JSON').click()
dl.value.save_as(backup)
ev("db.stars=[];db.notes=[];save()")
p.locator('input[type=file]').set_input_files(backup)
p.wait_for_function("db.stars.length===3&&!!document.querySelector('.hero')")
assert ev("db.stars.includes(1099)&&db.notes[0].body==='<b>Gauss</b>'&&timer.ms===1860000")
print("search, theme, semesters, favorite & backup OK")
ev("go('exam',0)")
click("main section:nth-last-of-type(2) .primary")
p.locator("main input").first.fill("my answer")
ev("exam.i=1;saveExam();render()")
p.reload()
p.wait_for_selector("#left")
assert ev("exam.i===1&&exam.a[0][0]==='my answer'")
ev("exam.end=Date.now()-100;saveExam()")
p.reload()
p.wait_for_selector("main h1")
assert ev("!exam&&db.examlog.length===1&&db.examlog[0].a[0][0]==='my answer'")
print("exam autograde OK")
for width in [320,390,768,1280]:
 p.set_viewport_size({"width":width,"height":820})
 result=ev("""()=>{let issues=[],check=(key)=>{if(document.body.scrollWidth>innerWidth||document.querySelector('.katex-error'))issues.push(key)};
 for(let key of ['home','courses','theory','practice','exam','formula','lab','tools','docs','report','notes','settings']){go(key);check(key)}
 for(let i=0;i<7;i++){go("topic",i);check("course"+i)}
 courseForms(-1);let cards=0;for(let i=0;i<15;i++){filterForms(i);check("forms"+i);cards+=document.querySelectorAll(".reference").length}
 for(let i=0;i<80;i++){learn(i);check(i)}
 return [cards,issues]}""")
 print(width,result)
 assert result==[180,[]]
ev("go('home')")
p.set_viewport_size({"width":390,"height":845})
p.locator("nav").get_by_text("Teoria",exact=True).click()
assert "80 lezioni" in p.locator("#lessonCount").inner_text()
p.fill("#theoryFilters input","gauss")
p.locator(".lessonLink").first.click()
p.get_by_text("Universitaria",exact=True).click()
assert p.locator(".step").count()>=3
assert ev("window.back()")=="handled"
assert p.input_value("#theoryFilters input")=="gauss"
ev("drill(0,444,5,'case')")
assert p.locator(".partAnswer").count()==4
ev("reveal(100)")
solution=p.locator("#solution b").last.inner_text().split(" · ")[1:]
expected=[x.split(" = ")[1] for x in solution]
ev("drill(0,444,5,'case')")
p.locator("#answer").fill(expected[0])
p.locator("#part1").fill("999")
p.locator("#part3").fill(expected[3])
p.get_by_text("Verifica",exact=True).click()
assert p.locator("#feedback .passed").count()==2
assert p.locator("#feedback .missed").count()==2
assert "Mancante" in p.locator("#feedback").inner_text()
p.get_by_text("Riprova i punti errati").click()
assert p.input_value("#answer")==expected[0] and p.input_value("#part3")==expected[3]
assert p.input_value("#part1")==""
p.locator("#part1").fill(expected[1])
p.locator("#part2").fill(expected[2])
p.get_by_text("Verifica",exact=True).click()
assert p.locator("#feedback .passed").count()==4
assert not ev("db.history[0].ok")
before=p.locator(".question").inner_text()
p.get_by_text("Nuova variante",exact=True).click()
assert before!=p.locator(".question").inner_text()
ev("go('report')")
p.locator(".register summary").first.click()
p.get_by_text("Riprova questa traccia",exact=True).first.click()
assert before==p.locator(".question").inner_text()
p.fill("#answer","-99")
p.get_by_text("Verifica",exact=True).click()
assert p.locator("#feedback .step").first.is_visible()
ev("go('exam',0);review=null;render();document.querySelector('#qty').value=1;begin()")
ev("exam.tasks=[{...exam.tasks[0]}];exam.a=[exam.tasks[0].parts.map((p,i)=>i===0?p.value:'')];saveExam()")
points=ev("Math.round(30/exam.tasks[0].parts.length)")
p.reload()
p.wait_for_selector("#left")
ev("finish(true)")
assert ev("db.examlog[0].score")==points
assert p.locator(".passed").count()==1
print("theory, lesson, bookmarks, first try, replay and partial credit OK")
for width in [320,390,1280]:
 p.set_viewport_size({"width":width,"height":800})
 issues=ev("""()=>{let issues=[];for(let i=0;i<80;i++){drill(i,23,7,'set');document.querySelector('#answer').value='?';window.answer();if(document.body.scrollWidth>innerWidth||document.querySelector('.katex-error'))issues.push(i)}return issues}""")
 assert not issues,(width,issues)
print("All 80 advanced sets with explanations fit three viewports")

assert not errors,errors
print("OK")

ev("openTable()")
assert p.locator(".formulaRow").count()==180
assert p.locator(".formulaSection").count()==7
for width in [320,390,768,1280]:
 p.set_viewport_size({"width":width,"height":830})
 ev("document.querySelectorAll('.formulaSection').forEach(el=>el.open=true)")
 assert ev("document.body.scrollWidth<=innerWidth&&!document.querySelector('.katex-error')"),width
p.fill(".formulaFilter input","Rolle")
assert p.locator(".formulaRow").count()==1
click(".formulaRow summary")
assert p.locator(".formulaRow details p").first.is_visible()
click("[data-view=cards]")
assert p.locator(".reference").count()==1
click("[data-view=table]")
assert p.locator(".formulaRow").count()==1
p.set_viewport_size({"width":390,"height":820})
ev("drill(28,66,5,'case')")
assert "non definita" in p.locator(".explore output").inner_text()
p.locator(".explore input").press("ArrowRight")
assert "non definita" not in p.locator(".explore output").inner_text()
p.locator("#answer").fill("3")
click("#guideButton")
assert "Coniugato" in p.locator("#walk").inner_text()
click("#walk .primary")
p.get_by_text("Fammi vedere i conti",exact=True).first.click()
assert "radice" in p.locator("#walk").inner_text()
click("#walk .primary")
click("#walk .text")
for i in range(4):click("#walk .primary")
assert p.input_value("#answer")=="3" and p.locator("#walk").inner_text()==""
p.locator("#part1").focus()
click("header .openCalculator")
click(".angles button:last-child")
for k in ["sin","3","0",")","="]:click(f'.keys [data-key="{k}"]')
assert p.locator("#result").inner_text()=="0,5"
click(".insert button")
assert p.input_value("#part1")=="0,5" and p.input_value("#answer")=="3"
click("header .openCalculator")
p.fill("#expression","1/0")
p.press("#expression","Enter")
assert "zero" in p.locator("#result").inner_text()
p.fill("#expression","Ans+2")
p.press("#expression","Enter")
assert p.locator("#result").inner_text()=="2,5"
p.keyboard.press("Escape")
click("header .openCalculator")
assert p.locator("#result").inner_text()=="2,5"
for width in [320,390,1280]:
 p.set_viewport_size({"width":width,"height":740})
 assert ev("document.querySelector('dialog').scrollWidth<=document.querySelector('dialog').clientWidth")
p.keyboard.press("Escape")
for width in [320,390,1280]:
 p.set_viewport_size({"width":width,"height":825})
 issues=ev("""()=>{let issues=[];for(let i=0;i<80;i++){drill(i,53,6,'case');guide();if(document.body.scrollWidth>innerWidth||!document.querySelector('.guided .concept')||document.querySelector('.katex-error'))issues.push(i)}return issues}""")
 assert not issues,(width,issues)
assert not errors,errors
print("Formula tables, interactive plots, walkthroughs and calculator OK")
