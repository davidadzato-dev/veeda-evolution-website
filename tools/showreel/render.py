import asyncio,sys,os,shutil
from playwright.async_api import async_playwright
FPS=25; mode=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1920,'height':1080}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/reel/index.html'); await pg.wait_for_timeout(1500)
        dur=await pg.evaluate('__dur'); print('dur',dur,errs)
        if mode=='stills':
            for t in [1.5,2.9,3.6,4.5,7.2,12,20,24.5,26,29,31]:
                if t>dur: continue
                await pg.evaluate(f'__frame({t})'); await pg.screenshot(path=f'st_{t:05.1f}.jpg',type='jpeg',quality=60)
        else:
            shutil.rmtree('fr',ignore_errors=True); os.makedirs('fr')
            for i in range(int(dur*FPS)):
                await pg.evaluate(f'__frame({i/FPS})'); await pg.screenshot(path=f'fr/{i:05d}.jpg',type='jpeg',quality=90)
        await b.close()
asyncio.run(main())
