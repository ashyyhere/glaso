import assert from 'node:assert/strict';
import test from 'node:test';
import { project } from '../public/render.js';

test('neutral angles preserve the coordinates around the canvas center', () => {
  assert.deepEqual(project(-100, 220, [0, 0, 0]), [320, 640]);
});

test('turn and tilt create different projected scales at opposite edges', () => {
  for (const angles of [[0, 50, 0], [50, 0, 0]]) {
    const near = project(200, 200, angles);
    const far = project(-200, -200, angles);
    assert.notEqual(near[0] - 420, 420 - far[0]);
    assert.notEqual(near[1] - 420, 420 - far[1]);
  }
});

test('extreme poses keep the projected glass panel inside the export', () => {
  for (const tilt of [-50, 0, 50]) {
    for (const turn of [-50, 0, 50]) {
      for (const rotation of [-35, 0, 35]) {
        for (const x of [-223, 223]) {
          for (const y of [-286, 286]) {
            assert.ok(project(x, y, [tilt, turn, rotation]).every(value => value > 0 && value < 840));
          }
        }
      }
    }
  }
});
