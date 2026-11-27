CREATE TABLE IF NOT EXISTS datasets (
  key     TEXT PRIMARY KEY,   -- t.d. "kommunar.json" eller "hist/1577.json"
  json    TEXT NOT NULL,
  updated TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS runs (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  key     TEXT NOT NULL,
  updated TEXT NOT NULL,
  ok      INTEGER NOT NULL,
  msg     TEXT
);
