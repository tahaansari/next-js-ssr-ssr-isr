// ttfb-test.js
import fetch from 'node-fetch';
import { performance } from 'perf_hooks';
import Table from 'cli-table3';

const BASE_URL = 'http://localhost:3000'; // change to your deployed site
const ENDPOINTS = [
  { name: 'SSG', path: '/ssg' },
  { name: 'ISR', path: '/isr' },
  { name: 'SSR', path: '/ssr' }
];

const REQUESTS_PER_ENDPOINT = 5;

async function measureTTFB(url) {
  const start = performance.now();
  const res = await fetch(url);
  await res.text(); // read full body to measure completion time
  const ttfb = res.headers.get('x-response-time')
    ? parseFloat(res.headers.get('x-response-time'))
    : performance.now() - start;
  return ttfb;
}

async function runTests() {
  const results = [];

  for (const endpoint of ENDPOINTS) {
    const times = [];
    for (let i = 0; i < REQUESTS_PER_ENDPOINT; i++) {
      const ttfb = await measureTTFB(BASE_URL + endpoint.path);
      times.push(ttfb);
      console.log(`${endpoint.name} [${i + 1}/${REQUESTS_PER_ENDPOINT}]: ${ttfb.toFixed(2)} ms`);
    }
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    results.push({ name: endpoint.name, average: avg.toFixed(2) });
  }

  // Print results table
  const table = new Table({
    head: ['Page Type', 'Avg TTFB (ms)'],
    colWidths: [15, 20]
  });

  results.forEach(r => {
    table.push([r.name, r.average]);
  });

  console.log('\nTTFB Comparison:\n');
  console.log(table.toString());
}

runTests();
