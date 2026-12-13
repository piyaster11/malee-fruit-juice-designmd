import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page()
    pg.on('console',lambda m: print('C',m.type,m.text,flush=True)); pg.on('pageerror',lambda e: print('PE',e,flush=True))
    await pg.goto('file:///workspace/malee-fruit-juice-designmd/index.html'); await pg.wait_for_timeout(1500)
    print('t',await pg.evaluate('typeof window.MALEE_FJ'),await pg.evaluate('document.scripts.length'),flush=True); print('cards',await pg.evaluate("document.querySelectorAll('.pcard').length"),flush=True)
    await b.close()
asyncio.run(main())
