//const{test, expect} = require("@playwright/test");
import{test, expect} from "@playwright/test";
test('Practice page', async({page}) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.locator(".radioButton").nth(1).click();
    await page.locator("#autocomplete").fill("Ind"); // we can use pressSequentially("ind", { delay: 150 }); this intead of fill { delay: 150 } due to heavy teafiic it may gave error so after enter i 150 ms mail and d 150 ms wait
    await page.locator(".ui-menu-item-wrapper").getByText("India",{exact:true}).click();
    await page.locator("#dropdown-class-example").selectOption("Option2");
    const checkBoxs = await page.locator('input[type="checkbox"]');
    for(let i=0; i<await checkBoxs.count(); i++){
        await checkBoxs.nth(i).check();
       // console.log(await checkBoxs.nth(i).isChecked());
        await expect(checkBoxs.nth(i)).toBeChecked();
        //await page.locator("#checkBoxOption1").check();
        //await page.locator("#checkBoxOption2").check();
    }   
    await expect(page.locator('.blinkingText')).toContainText('QA job'); // to check the text correct or not 
    const expectedURL = "https://rahulshettyacademy.com/qa-career-accelerator-job-ready";// check the hyper link validate href, id, class, target, etc.
    await expect (page.locator('.blinkingText')).toHaveAttribute("href", expectedURL);
    const parentlink = await page.locator('.blinkingText').click();
    const [newpage] =await Promise.all([page.context().waitForEvent('page'), parentlink]);
    await newpage.waitForLoadState();
    await expect(newpage.locator('h1')).toContainText('From QA Learner to Hired Professional in 90 Days');
    console.log(await newpage.locator('h1').textContent());
    //await page.pause();


});

