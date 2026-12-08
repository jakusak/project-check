"""Check account creation boundaries without creating additional accounts."""
import asyncio
from playwright.async_api import async_playwright
from lovable_playwright_defaults import signed_in_context

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await signed_in_context(browser)
        page = await context.new_page()
        await page.goto("http://localhost:8080/admin/users")
        await page.wait_for_timeout(1500)
        await page.screenshot(path="/tmp/browser/corentin-account/manage.png")
        results = await page.evaluate('''async () => {
          const { supabase } = await import('/src/integrations/supabase/client.ts');
          const invalidAuth = await supabase.functions.invoke('admin-create-user', {
            headers: { Authorization: 'Bearer invalid' }, body: { email: 'not-an-email' }
          });
          const invalidEmail = await supabase.functions.invoke('admin-create-user', {
            body: { email: 'not-an-email' }
          });
          return [invalidAuth.error?.context?.status, invalidEmail.error?.context?.status];
        }''')
        assert results == [401, 400], results
        print("Invalid sessions and invalid email addresses rejected")
        await browser.close()

asyncio.run(main())