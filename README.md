# CDC Incremental Exporter (Final Submission Version)

## Project Overview

This project implements a production-ready Incremental Data Export System using a file-based Change Data Capture (CDC) mechanism.

The system detects newly updated records based on timestamps and exports only incremental changes.

---

## Architecture

data/data.json  -> Source dataset  
lastExport.json -> Stores last export timestamp  
output/         -> Generated export files  
logs/app.log    -> Application logs  

Scheduler (node-cron) triggers exporter periodically.

---

## Features

- Timestamp-based incremental export
- State persistence
- Cron scheduler
- Structured logging (Winston)
- Docker support
- Seed script
- Basic test directory

---

## Setup Instructions

1. Install dependencies:
   npm install

2. Create .env file from .env.example:
   EXPORT_INTERVAL=*/1 * * * *

3. Start application:
   npm start

---

## Seed Data

npm run seed

---

## Run Tests

npm test

---

## Docker

docker build -t cdc-exporter .
docker compose up

---

## Folder Structure

- src/        -> Application source code
- data/       -> Source data
- output/     -> Exported files (gitignored)
- logs/       -> Logs
- seeds/      -> Seed script
- tests/      -> Test scripts

---

## Conclusion

This project demonstrates incremental data export using Change Data Capture logic with scheduler automation and state management.
