import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { toMatchImageSnapshot } from 'jest-image-snapshot';

expect.extend({ toMatchImageSnapshot });

const screenshotsDir = path.resolve(__dirname, '../../__screenshots__');

const currentDir = path.join(screenshotsDir, 'Example');
const baselineDir = path.join(screenshotsDir, 'baseline');

describe('Visual Regression', () => {
  const files = fs
    .readdirSync(currentDir)
    .filter((file) => file.endsWith('.png'));

  for (const file of files) {
    it(`matches ${file}`, () => {
      const image = fs.readFileSync(path.join(currentDir, file));
      expect(image).toMatchImageSnapshot({
        customSnapshotsDir: baselineDir,
        customSnapshotIdentifier: file.replace(/\.png$/, ''),
      });
    });
  }
});
