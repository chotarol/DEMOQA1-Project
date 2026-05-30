import { test, expect } from '@playwright/test';

test.describe('DemoQA Book Store API', () => {
  test('@api @smoke should return a list of books from the Book Store API', async ({ request }) => {
    const response = await request.get('/BookStore/v1/Books');
    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(Array.isArray(body.books)).toBe(true);
    expect(body.books.length).toBeGreaterThan(0);
    expect(body.books[0].title).toBeTruthy();
  });

  test('@api should include author metadata for every book', async ({ request }) => {
    const response = await request.get('/BookStore/v1/Books');
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.books.every((book) => typeof book.author === 'string')).toBe(true);
  });
});
