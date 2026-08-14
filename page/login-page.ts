import { Page } from "@playwright/test";
import { BasePage } from "./base-page";

export class LoginPage extends BasePage {
    // khai báo thêm các thuộc tính (xpath) đặc trưng của riêng LoginPage (nếu có)
    xPathUsername = "#username";
    xPathPassword = "#password";
    xPathBtnLogin = '#btnLogin';

    // hàm khởi tạo
    constructor(page: Page) {
        super(page);
    };

    // tương tự, khai báo thêm các phương thức đặc trưng của riêng LoginPage (nếu có)
    async navigateToLoginPage() {
        this.navigateTo("url_to_login_page");
    };

    async fillUserName(username: string) {
        await this.page.locator(this.xPathUsername).fill(username);
    };

    async fillPassword(password: string) {
        await this.page.locator(this.xPathPassword).fill(password);
    };

    async clickBtnLogin() {
        await this.page.locator(this.xPathBtnLogin).click();
    };

    async logIn(username: string, password: string) {
        await this.fillUserName(username);
        await this.fillPassword(password);
        await this.clickBtnLogin();
    }
}