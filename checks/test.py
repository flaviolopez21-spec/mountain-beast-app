import threading,http.server,json,sys,os,datetime,functools
from pathlib import Path
from playwright.sync_api import sync_playwright
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Quiet,directory=Path(__file__).resolve().parents[1]))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('BROWSER'),args=['--no-sandbox'])
 ctx=b.new_context(viewport={'width':390,'height':844},timezone_id='America/Los_Angeles',reduced_motion='reduce',has_touch=True)
 p=ctx.new_page()
 errors=[]
 p.on('pageerror',lambda e: (print('Page error',e),errors.append(str(e))))
 p.on('console',lambda m: (print(m.text),errors.append(m.text)) if m.type=='error' else None)
 p.on('dialog',lambda d:d.accept())
 p.set_default_timeout(3500)
 p.clock.set_fixed_time(datetime.datetime(2026,12,28,12,0,tzinfo=datetime.timezone.utc))
 p.goto(url)
 p.wait_for_function("navigator.serviceWorker.controller !== null")
 e=p.evaluate
 click=lambda sel:p.locator(sel).first.click()
 tab=lambda name:click('[data-target='+name+']')
 fill=lambda key,value:p.locator('#sessionForm [name='+key+']').fill(str(value))
 def check(test):
  val=e(test)
  assert val,test
  assert not errors,errors
  print('PASS',test[:68])
 check('state.sessions.length===0 && !latestVo2() && !state.checkins.length')
 check('Object.values(PROGRAMS).every(program=>program.weeks.length===12&&program.weeks.every(w=>w.days.length===7))')
 check('Object.values(PROGRAMS).flatMap(p=>p.weeks.flatMap(w=>w.days)).filter(d=>d.type==="VO₂ Intervals").every(d=>guidedPhases(d).phases[0].seconds>=600 && guidedPhases(d).phases.at(-1).label==="Cool-down")')
 for w in (320,390,768,1280):
  p.set_viewport_size({'width':w,'height':850})
  for name in ['log','plan','progress','coach','today']:
   tab(name)
   assert e('document.documentElement.scrollWidth<=innerWidth'),(w,name,e('document.documentElement.scrollWidth'))
   assert e('document.querySelector(".view.active").id')==name
   assert e("el('bottomNav').scrollWidth<=el('bottomNav').clientWidth+1")
 print('PASS five tabs at four viewport sizes')
 p.set_viewport_size({'width':390,'height':844})
 click('.week-day.future')
 check('el("daySheet").open && el("dayLog").hidden')
 click('#dayClose')
 click('[data-readiness=yellow]')
 check('el("routeStats").innerText.includes("20 min")')
 click('[data-readiness=red]')
 check('el("timerTools").hidden && el("goSession").textContent==="Log rest"')
 click('[data-readiness=green]')
 click('#todayOptions summary');click('#skipTodayButton')
 check('!badgeEarned(1)&&weeklyStats().completion===0&&weeklyStats().cardio===0')
 click('#completeTodayButton');click('#rewardDone')
 check('badgeEarned(1)&&weeklyStats().cardio===30 && state.sessions.length===1')
 tab("log");fill("minutes",34);fill("notes","edited");click('#sessionSubmitButton')
 check('state.sessions.length===1 && state.sessions[0].minutes===34 && state.sessions[0].notes==="edited"')
 fill("notes","changed");click("#sessionSubmitButton")
 check('state.sessions.length===1 && state.sessions[0].notes==="changed"')
 click("#addExtraSession")
 fill("minutes",12);fill("effort",3);fill("notes","park")
 click("#sessionSubmitButton")
 check('state.sessions.length===2 && weeklyStats().uniqueDates===1 && weeklyStats().cardio===46')
 p.fill('#searchHistory','park')
 check('document.querySelectorAll(".history-card").length===1')
 p.fill('#searchHistory','')
 click('#addExtraSession')
 p.select_option('#sessionType','Strength A')
 for k,v in (('minutes',30),('effort',6),('sets0',3),('reps0',5),('weight0',75),('rpe0',7)):fill(k,v)
 click('#sessionSubmitButton')
 p.locator('.history-card').filter(has_text='Strength A').get_by_text("Edit").click()
 check('el("sessionForm").elements.weight0.value==="75"')
 tab('progress')
 for m,v in [('vo2','34.1'),('weight','180.2')]:
  p.fill('#weeklyCheckinForm [name='+m+']',v)
  click('#weeklyCheckinForm button[type=submit]')
 check('state.weeklyCheckins.length===1&&state.checkins.length===1&&latestVo2()===34.1')
 click("#settingsButton")
 xml='<HealthData>'+(' '*524262)+'<Record type="HKQuantityTypeIdentifierVO2Max" value="33.5" unit="ml/kg/min" endDate="2025-01-01 08:00:00 -0800"/><Record type="HKQuantityTypeIdentifierRestingHeartRate" value="62" endDate="2025-01-03 09:00:00 -0800"/><Workout workoutActivityType="HKWorkoutActivityTypeWalking" duration="30" durationUnit="min" endDate="2025-01-03 09:00:00 -0800"/></HealthData>'
 p.set_input_files('#healthImport',dict(name="export.xml",mimeType='text/xml',buffer=xml.encode()))
 p.wait_for_function('state.healthImport?.workoutCount===1')
 check('latestRestingHr()===62&&latestVo2()===34.1&&trendPoints("vo2").length===2')
 with p.expect_download() as data:click('#exportData')
 backup=json.loads(data.value.path().read_text())
 with p.expect_download() as csv:click('#exportCsv')
 assert 'park' in csv.value.path().read_text()
 print("PASS CSV export")
 p.set_input_files('#importData',dict(name="invalid.json",mimeType='application/json',buffer=b'{"state":{}}'))
 p.wait_for_timeout(150)
 check('state.sessions.length===3&&el("settingsDialog").open')
 click('#resetData')
 check('state.sessions.length===0')
 click('#settingsButton')
 p.set_input_files('#importData',dict(name="backup.json",mimeType='application/json',buffer=json.dumps(backup).encode()))
 p.wait_for_function('!el("settingsDialog").open')
 check('state.sessions.length===3&&latestRestingHr()===62')
 tab('today')
 ctx.set_offline(True)
 p.reload()
 check('state.sessions.length===3&&el("goSession").textContent==="Edit log"')
 ctx.set_offline(False)
 e('''()=>{const old=initialState();old.programStarts["vo2-rebuild"]="2026-06-15";
 old.sessions=[{source:"planned",date:"2026-06-15",type:"Zone 2 Walk",minutes:31,distance:2,notes:"walk"},{source:"planned",date:"2026-06-15",type:"Zone 2 Walk",minutes:31,notes:"good"},{date:"2026-06-15",source:"manual",type:"Zone 2 Walk",minutes:3}];localStorage.setItem(STORAGE_KEY,JSON.stringify(old))}''')
 p.reload()
 check('state.sessions.length===2&&state.sessions[0].distance===2&&state.sessions[0].notes.includes("good")&&el("goSession").textContent==="Start new block"')
 click('#goSession')
 check('currentWeek()===1 && state.sessions.length===2 && !weeklyStats().completion')
 click('#todayOptions summary');click('#swapSessionBtn');click('[data-type="VO₂ Intervals"]')
 check('effectivePlan().type==="VO₂ Intervals"&&plannedSessionDraft().type==="VO₂ Intervals"')
 click('#goSession');click('#sessionCountdown')
 p.wait_for_timeout(400)
 check('timerState.running&&timerState.totalRounds===5&&timerState.phases.length===12')

 click('#fieldBriefPause')
 check('!timerState.running')
 p.reload()
 check('timerState.kind==="guided" && !timerState.running')
 click('#goSession');click('#fieldBriefPause')
 e('timerState.deadline=Date.now()-62000;tickTimer()')
 check('timerState.phaseIndex===2')
 click('#fieldBriefDone')
 check('el("sessionForm").elements.rounds.value==="1"&&state.sessions.length===2')
 click('#sessionSubmitButton')
 check('state.sessions.length===3&&plannedSessionFor().minutes===11&&plannedSessionFor().type==="VO₂ Intervals"')
 click('#rewardDone')
 tab('plan')
 p.select_option('#programSelector','cardio-hiking')
 check('activeProgram().id==="cardio-hiking"&&!plannedSessionFor()&&!activeTodaySwap()')
 check('(()=>{state.programStarts[state.selectedProgram]="2026-03-02";return currentWeek(atNoon("2026-03-09"))===2})()')
 tab("coach");click("#weeklyJump")
 check('el("progress").classList.contains("active")')
 assert not errors,errors
 # Start the program library tests with an empty local profile.
 e('localStorage.removeItem(STORAGE_KEY)')
 p.reload()
 programs=['5k-builder','strength-base','ruck-builder','health-longevity','conditioning','maintenance']
 assert e('Object.keys(PROGRAMS).slice(2)')==programs
 check('Object.keys(PROGRAMS).length===8 && !document.querySelector("#programSelector option:disabled")')
 invalid=e('''()=>{
   const failures=[];
   for (const program of Object.values(PROGRAMS).slice(2)){
     program.weeks.forEach((week,w)=>{
       if(!week.days.some(d=>d.type==="Rest")||week.days.reduce((t,d)=>t+d.minutes,0)!==parseInt(week.target)) failures.push([program.id,w,"totals"]);
       week.days.forEach((day,i)=>{
         for (const color of ["green","yellow","red"]){
           const plan=adjustedPlan({...day,weekData:week},color);
           const {phases,rounds}=guidedPhases(plan);
           if (!plan.structured || !plan.main.length || !plan.title || !plan.effort ||
               phases.some(p=>!(p.seconds>0)) || phases.reduce((n,p)=>n+p.seconds,0)!==plan.minutes*60 ||
               (plan.n && (rounds!==plan.n || phases.filter(p=>p.work).length!==rounds)) ||
               ((color==="red" || day.type==="Rest") && (plan.type!=="Rest" || phases.length || plan.minutes)) ||
               (color==="yellow" && day.minutes>0 && plan.minutes>=day.minutes))
             failures.push([program.id,w+1,i+1,color,plan.minutes,phases.length]);
         }
       });
     });
   }
   return failures;
 }''')
 assert not invalid,invalid[:10]
 print('PASS all 504 days across three readiness states, including exact timer lengths')
 check('PROGRAMS["5k-builder"].weeks[11].days[5].type==="Benchmark"')
 check('PROGRAMS["strength-base"].weeks[9].days[0].movements[0].includes("5×5")')
 check('PROGRAMS["ruck-builder"].weeks.every((w,i)=>w.days[5].packLimit===(i<4?0:i<8?5:7.5))')
 check('PROGRAMS.maintenance.weeks.every(w=>w.days.filter(d=>d.type==="Rest").length===3)')
 for key,days,goal in zip(programs,[4,4,4,6,4,4],[3,2,1,4,2,2]):
  tab('plan')
  previous=e('state.selectedProgram')
  click('#openLibrary')
  assert p.locator('.bookEntry').count()==8
  click('[data-preview="'+key+'"]')
  p.select_option('#previewWeek','12')
  click('.previewDays summary')
  assert e('el("previewWeek").value==="12" && document.querySelectorAll(".previewDays > details").length===7 && state.selectedProgram')==previous
  for width in (320,390):
   p.set_viewport_size({'width':width,'height':844})
   assert e('el("programBook").scrollWidth<=el("programBook").clientWidth+1'),key
  click('#chooseProgram')
  assert e('activeProgram().id')==key
  assert e('[currentWeek(),currentDay(),weeklyStats().plannedSessions,focusStats(1).goal]')==[1,0,days,goal]
  assert e('''()=>{
    const stats={logs:[{effort:9}],uniqueDates:3,plannedSessions:4};
    const {suggestion:s}=programReview(1,stats,false,false);
    return s && s.targetWeek===2 && s.variable==="lighter" && !programReview(1,stats,true,false).suggestion && !programReview(12,stats,false,false).suggestion;
  }'''),key
  for name in ['progress','coach','log','today']:
   tab(name)
   assert e('document.documentElement.scrollWidth<=innerWidth'),(key,name)
  assert not errors,errors
  print('PASS preview, start, metrics, coach and weekly adjustment',key)
  if key in ['5k-builder','conditioning']:
   click('#goSession');click('#sessionCountdown')
   p.wait_for_function('timerState.running')
   check('timerState.totalRounds===effectivePlan().n')
   e('timerState.deadline=Date.now()-65000;tickTimer()')
   click('#fieldBriefDone')
   check('el("sessionForm").elements.rounds.value==="1" && el("sessionForm").elements.hardSeconds.value==="60"')
   fill('distance','0.52');fill('route','test')
   click('#sessionSubmitButton');click('#rewardDone')
   check('focusStats(1).count===1 && +plannedSessionFor().rounds===1 && +plannedSessionFor().distance===0.52')
  if key=='strength-base':
   tab('log')
   fill('sets0',2);fill('weight0',15);fill('reps0',5)
   click('#sessionSubmitButton');click('#rewardDone')
   check('+plannedSessionFor().sets0===2 && +plannedSessionFor().weight0===15')
   tab('progress')
   check('el("programProgress").innerText.includes("Sets logged") && focusStats(1).count===1')
 tab('plan')
 p.select_option('#programSelector','5k-builder')
 ctx.set_offline(True)
 p.reload()
 check('state.sessions.length===3 && activeProgram().id==="5k-builder" && plannedSessionFor().type===runType && focusStats(1).count===1')
 tab('plan');click('#openLibrary');click('[data-preview="ruck-builder"]')
 check('el("previewWeek").options.length===12 && activeProgram().id==="5k-builder"')
 ctx.set_offline(False)
 assert not errors,errors
 b.close()
