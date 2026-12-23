const { test, expect } = require("@playwright/test");

test("user can add, complete, filter, edit, and keep todos after reload", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "把今天，整理清楚。" })).toBeVisible();

  const input = page.getByRole("textbox", { name: "待辦事項" });
  await input.fill("買牛奶");
  await page.getByRole("button", { name: "新增" }).click();
  await input.fill("整理桌面");
  await page.getByRole("button", { name: "新增" }).click();
  await expect(page.locator("#todo-list .todo-item")).toHaveCount(2);

  await page.getByRole("button", { name: "完成「買牛奶」" }).click();
  await expect(page.getByText("1 件待辦・1 件已完成")).toBeVisible();

  await page.getByRole("button", { name: "已完成", exact: true }).click();
  await expect(page.locator("#todo-list .todo-item")).toHaveCount(1);
  await expect(page.getByText("買牛奶", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "全部" }).click();

  await page.getByRole("button", { name: "編輯「整理桌面」" }).click();
  await page.getByRole("textbox", { name: "編輯待辦事項" }).fill("整理書桌");
  await page.getByRole("button", { name: "儲存" }).click();
  await expect(page.getByText("整理書桌", { exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByText("買牛奶", { exact: true })).toBeVisible();
  await expect(page.getByText("整理書桌", { exact: true })).toBeVisible();
});

test("user can cancel or confirm clearing completed todos", async ({ page }) => {
  await page.goto("/");
  const input = page.getByRole("textbox", { name: "待辦事項" });
  await input.fill("清理收件匣");
  await page.getByRole("button", { name: "新增" }).click();
  await page.getByRole("button", { name: "完成「清理收件匣」" }).click();

  page.once("dialog", (dialog) => dialog.dismiss());
  await page.getByRole("button", { name: "清除已完成" }).click();
  await expect(page.getByText("清理收件匣", { exact: true })).toBeVisible();

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "清除已完成" }).click();
  await expect(page.getByText("目前沒有任務")).toBeVisible();
});
