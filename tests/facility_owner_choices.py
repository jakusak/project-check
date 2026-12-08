"""Signed-in regression check; run after lovable auth-session --json --self."""
import asyncio
from playwright.async_api import async_playwright
from lovable_playwright_defaults import signed_in_context

TEAMS = {
    'provence': ['Contractor', 'Corentin', 'Steve', 'Steve & Corentin'],
    'tuscany': ['Contractor', 'Massimo', 'Simone'],
    'czech': ['Contractor', 'Federico', 'Vojta'],
    'croatia': ['Contractor', 'Vela'],
}

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await signed_in_context(browser)
        page = await context.new_page()
        for hub, team in TEAMS.items():
            await page.goto('http://localhost:8080/facilities/' + hub)
            await page.get_by_text('Filter by owner:', exact=True).wait_for()
            await page.get_by_role('combobox').first.click()
            choices = await page.get_by_role('option').all_text_contents()
            assert sorted(choices) == sorted(['All Team', 'Unassigned'] + team), (hub, choices)
            await page.keyboard.press('Escape')
            edit = page.get_by_title('View / edit details').first
            if await edit.count():
                await edit.click()
                dialog = page.get_by_role('dialog')
                await dialog.get_by_role('combobox').first.click()
                choices = await page.get_by_role('option').all_text_contents()
                assert sorted(choices) == sorted(['Unassigned'] + team), (hub, choices)
                await page.get_by_role('listbox').screenshot(path='/tmp/browser/hub-owners/' + hub + '.png')
                await page.keyboard.press('Escape')
                await dialog.get_by_role('button', name='Cancel', exact=True).click()
            print(hub + ': correct hub-specific employee choices, one Contractor')
        await page.goto('http://localhost:8080/facilities/provence')
        await page.get_by_text('Filter by owner:', exact=True).wait_for()
        inbox = page.get_by_text('📥 Inbox – Assign to Weekly or Long-Term', exact=False).locator('../..')
        delete = inbox.get_by_role('button', name='Delete project:', exact=False).first
        assert await delete.count() == 1
        confirmations = []
        async def dismiss_confirmation(confirm):
            confirmations.append(confirm.message)
            await confirm.dismiss()
        page.on('dialog', dismiss_confirmation)
        await delete.click()
        assert len(confirmations) == 1 and 'Permanently remove' in confirmations[0]
        await delete.screenshot(path='/tmp/browser/hub-owners/delete.png')
        print('Inbox delete button opens confirmation; cancellation leaves the project intact')
        await browser.close()

asyncio.run(main())
