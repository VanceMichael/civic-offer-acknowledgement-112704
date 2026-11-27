import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const data = JSON.parse(await readFile(new URL('../data/records.json', import.meta.url), 'utf8'));

test("不同代理授权与同一面试场次的容量资料", () => {
  for (const [collection, rows] of Object.entries(data)) {
    const ids = rows.map((row) => row.id);
    assert.ok(ids.every((id) => typeof id === 'string' && id.length > 0), collection);
    assert.equal(new Set(ids).size, ids.length, collection);
  }
  for (const [collection, field, related] of [
  [
    "disclosures",
    "place",
    "places"
  ],
  [
    "mandates",
    "places",
    "places"
  ],
  [
    "applicants",
    "seen",
    "disclosures"
  ],
  [
    "sessions",
    "places",
    "places"
  ],
  [
    "invitations",
    "applicant",
    "applicants"
  ],
  [
    "invitations",
    "seen",
    "disclosures"
  ],
  [
    "invitations",
    "session",
    "sessions"
  ],
  [
    "employerNotices",
    "disclosure",
    "disclosures"
  ]
]) {
    const ids = new Set(data[related].map((row) => row.id));
    for (const row of data[collection]) {
      for (const id of [row[field]].flat()) {
        assert.ok(ids.has(id), collection + '/' + row.id + '/' + field);
      }
    }
  }
  for (const [collection, id, field, expected] of [
  [
    "sessions",
    "room-4",
    "seats",
    1
  ],
  [
    "disclosures",
    "sd-2",
    "shift",
    "轮班"
  ],
  [
    "applicants",
    "river",
    "allowed",
    [
      "ava"
    ]
  ],
  [
    "mandates",
    "mandate-b",
    "permissions",
    [
      "invite"
    ]
  ]
]) {
    assert.deepEqual(data[collection].find((row) => row.id === id)?.[field], expected);
  }
});
