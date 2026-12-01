import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const originalApiUrl = process.env.REACT_APP_API_URL;
const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

beforeEach(() => {
  process.env.REACT_APP_API_URL = 'https://shortener.example/';
});

afterEach(() => {
  if (originalApiUrl === undefined) {
    delete process.env.REACT_APP_API_URL;
  } else {
    process.env.REACT_APP_API_URL = originalApiUrl;
  }
  if (originalClipboard) {
    Object.defineProperty(navigator, 'clipboard', originalClipboard);
  } else {
    delete navigator.clipboard;
  }
  jest.restoreAllMocks();
  delete global.fetch;
});

function submitUrl(value) {
  fireEvent.change(screen.getByLabelText('Your long URL'), { target: { value } });
  fireEvent.click(screen.getByRole('button', { name: /shorten url/i }));
}

test('posts the URL and copies the resulting backend link', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ id: 'SQzpAECJ' }),
  });
  const writeText = jest.fn().mockResolvedValue();
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
  render(<App />);

  submitUrl('https://sanskar-07.netlify.app/');

  const result = await screen.findByRole('link', { name: 'https://shortener.example/SQzpAECJ' });
  expect(result).toHaveAttribute('href', 'https://shortener.example/SQzpAECJ');
  expect(global.fetch).toHaveBeenCalledWith('https://shortener.example/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: 'https://sanskar-07.netlify.app/' }),
  });
  fireEvent.click(screen.getByRole('button', { name: /copy link/i }));
  expect(await screen.findByRole('status')).toHaveTextContent('Copied to clipboard!');
  expect(writeText).toHaveBeenCalledWith('https://shortener.example/SQzpAECJ');
});

test('rejects invalid URLs without making a request', () => {
  global.fetch = jest.fn();
  render(<App />);
  submitUrl('not a url');
  expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid URL');
  expect(global.fetch).not.toHaveBeenCalled();
});

test('reports server errors and invalid responses', async () => {
  global.fetch = jest.fn()
    .mockResolvedValueOnce({ ok: false, status: 500 })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ id: '../bad' }) });
  render(<App />);

  submitUrl('https://example.com');
  expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 500');
  submitUrl('https://example.com');
  expect(await screen.findByRole('alert')).toHaveTextContent('valid short ID');
});

test('explains how to copy when clipboard access fails', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ id: 'abc123' }),
  });
  Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: jest.fn().mockRejectedValue(new Error('Permission denied')) },
  });
  render(<App />);
  submitUrl('https://example.com');
  fireEvent.click(await screen.findByRole('button', { name: /copy link/i }));
  expect(await screen.findByRole('status')).toHaveTextContent('copy it manually');
});

test('reports missing backend configuration', async () => {
  delete process.env.REACT_APP_API_URL;
  global.fetch = jest.fn();
  render(<App />);
  submitUrl('https://example.com');
  expect(await screen.findByRole('alert')).toHaveTextContent('REACT_APP_API_URL');
  expect(global.fetch).not.toHaveBeenCalled();
});
