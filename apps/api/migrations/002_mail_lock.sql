-- Shared mail-lock counter. A rejected proof message increments it so every API
-- process waiting on the MySQL GET_LOCK returns send_failed. The next
-- attempt reads the new count and asks the port again.

CREATE TABLE mail_gate (
  id INT NOT NULL PRIMARY KEY,
  rejection_count BIGINT NOT NULL
);

INSERT INTO mail_gate (id, rejection_count) VALUES (1, 0);
