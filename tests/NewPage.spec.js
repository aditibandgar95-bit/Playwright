import{test,expect} from "@playwright/test"
import path from "node:path";

test("Alert TESt",async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    page.on("dailog",async dailog=>{
           const type= dailog.type();
           console.log(type);
           const message=dailog.message();
           console.log(message);
           expect(message).toBe('Click for JS Alert');
           await dailog.accpet();
    })
    await page.locator('//button[@onclick="jsAlert()"]').click();
    await page.waitForTimeout(2000);
       const alertMessage= await page.locator('#result');
       expect(alertMessage).toHaveText('You successfully clicked an alert');
})

test("window handling",async({page})=>{
        await page.goto('https://demo.automationtesting.in/Windows.html');
        await page.locator('//a[contains(text(),"Open New Tabbed Windows ")]');
        const[newPage]=await Promise.all([
            page.context().waitForEvent('page'),
            page.locator("//button[contains(text(),'    click   ')]").click(),
        ]);
            await newPage.waitForLoadState();
           const newpagemessage= await newPage.locator('//span[contains(text(),"Documentation")]');
           expect(newpagemessage).toHaveText('Documentation');
           await newPage.waitForTimeout(2000);
})

test("screenshoot",async({page})=>{
        await page.goto('https://www.flipkart.com/');
        await page.screenshot({path:"Screenshoots/flip.png"});
        await page.waitForTimeout(2000);
        console.log("screenshot succefully capture");
        
       const logo= await page.locator('//a[@title="Login"]');
       await logo.screenshot({path:"Screenshoots/fliplogo.png"});
})

test.only("file upload",async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/upload');
   const filePath=    path.join(__dirname,"../Screenshots/Playwright_Interview_Prep_TWJ.pdf");
    console.log(filePath);
    await page.locator('#file-upload').setInputFiles(filePath);
    await page.locator('#file-submit').click();
})