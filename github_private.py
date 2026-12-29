"""Publish the verified source list to a new private repository with GitHub CLI."""
from pathlib import Path
import subprocess as sp, json, os, shutil
os.chdir(Path(__file__).resolve().parent)
def run(*cmd): sp.run(cmd,check=True)
if not all(shutil.which(x) for x in ('gh','git')): raise SystemExit('Servono Git e GitHub CLI.')
run('gh','auth','status')
account=sp.check_output(['gh','api','user','--jq','.login'],text=True).strip()
if account.lower()!='kyoma0oin':raise SystemExit('Seleziona prima l’account GitHub Kyoma0oin.')
if not Path('.git').exists():
 run('git','init','-b','main')
 names=json.loads(Path('source-files.json').read_text())
 run('git','add','--','source-files.json',*names)
 run('git','-c','user.name=Wu Xuan','-c','user.email=215308462+Kyoma0oin@users.noreply.github.com','commit','-m','Axiom 1.0')
run('gh','repo','create',account+'/Axiom-UniVR','--private','--source=.','--remote=origin','--push')
