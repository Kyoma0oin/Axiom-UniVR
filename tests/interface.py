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
p.fill("main input","my answer")
ev("exam.i=1;saveExam();render()")
p.reload()
p.wait_for_selector("#left")
assert ev("exam.i===1&&exam.a[0]==='my answer'")
ev("exam.end=Date.now()-100;saveExam()")
p.reload()
p.wait_for_selector("main h1")
assert ev("!exam&&db.examlog.length===1&&db.examlog[0].a[0]==='my answer'")
print("exam autograde OK")
for width in [320,390,768,1280]:
 p.set_viewport_size({"width":width,"height":820})
 result=ev("""()=>{let issues=[],check=(key)=>{if(document.body.scrollWidth>innerWidth||document.querySelector('.katex-error'))issues.push(key)};
 for(let key of ['home','courses','practice','exam','formula','lab','tools','docs','report','notes','settings']){go(key);check(key)}
 for(let i=0;i<7;i++){go("topic",i);check("course"+i)}
 courseForms(-1);let cards=0;for(let i=0;i<15;i++){filterForms(i);check("forms"+i);cards+=document.querySelectorAll(".reference").length}
 for(let i=0;i<80;i++){learn(i);check(i)}
 return [cards,issues]}""")
 print(width,result)
 assert result==[180,[]]
assert not errors,errors
print("OK")
