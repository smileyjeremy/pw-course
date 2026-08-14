import { test, expect } from '@playwright/test';

test("Bài học 3: Todo page", async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/");
    await page.click('//a[@href="03-xpath-todo-list.html"]');

    const inputTask = page.getByPlaceholder("Enter a new task");
    const submitTask = page.getByRole("button", {name: "Add Task" });

    for(let i = 1; i <= 10; i++) {
        await inputTask.fill(`To do task #${i}`);
        await submitTask.click();
    };
    await expect(page.getByText("To do task #10")).toBeVisible();

    page.on('dialog', async  dialog => {
        await dialog.accept();
    });

    for(let n = 1; n <= 10; n++) {
        if (n % 2 === 1) {
        /* Phần code xác định locator dưới là SAI, xem Self note để hiểu rõ hơn
            const task = page.locator('#task-list > li').filter({hasText: `To do task #${n}`});
            // page.locator('#task-list > li') --> Tìm tất cả <li> trong #task-list trên toàn bộ page
            // .filter({hasText: `To do task #${i}`}) --> Trong các <li> vừa tìm ra được đó, hãy lọc ra các kết quả có text có chứa "..."
            await task.getByRole('button', {name: 'Delete'}).click(); // nghĩa là "Trong task vừa tìm được, hãy tìm một button có tên Delete, rồi click nó." Nó không tìm tất cả Delete button trên trang.
        }
    };
        */
            const task = page.locator('#task-list > li').filter({ has: page.getByText(`To do task #${n}`, {exact: true})});
            await task.getByRole('button', {name: 'Delete'}).click();
        };
    };
});