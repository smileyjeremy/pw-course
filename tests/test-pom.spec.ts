import { expect, test } from "@playwright/test";
import { LoginPage } from "../page/login-page";

test("Test POM", async ( { page }) => {
    const loginPage = new LoginPage(page);
    const username = "student01";
    const password = "newpassword01";

    await test.step("Navigate to login page then login", async () => {
        await loginPage.navigateToLoginPage();
        // Cach 1:
        await loginPage.logIn(username, password);

        // Cach 2:
        await loginPage.fillUserName(username);
        await loginPage.fillPassword(password);
        await loginPage.clickBtnLogin;
    
    });
});