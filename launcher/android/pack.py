from pathlib import Path
import base64
w=Path('web')
s=(w/'index.html').read_text().replace('<link rel="stylesheet" href="app.css">','<style>'+(w/'app.css').read_text()+'</style>').replace('src="icon.svg"','src="data:image/svg+xml;base64,'+base64.b64encode((w/'icon.svg').read_bytes()).decode()+'"')
for name in ['followups.js','app.js']:s=s.replace('<script src="'+name+'"></script>','<script>'+(w/name).read_text()+'</script>')
Path('assets/app.html').write_text(s)
