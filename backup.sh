#!/bin/bash

SOURCE_FILE="data/squares.json"
BACKUP_FOLDER="backups"
HOURLY_DAYS=7
DAILY_HOUR="23"

cd "$(dirname "$0")"

if [ ! -f "$SOURCE_FILE" ]; then
    echo "Nothing to back up, $SOURCE_FILE does not exist"
    exit 1
fi

mkdir -p "$BACKUP_FOLDER"

BACKUP_FILE="$BACKUP_FOLDER/squares-$(date +%Y-%m-%d-%H).json.gz"
gzip -c "$SOURCE_FILE" > "$BACKUP_FILE"
echo "Saved $BACKUP_FILE"

HOURLY_MINUTES=$((HOURLY_DAYS * 24 * 60))
find "$BACKUP_FOLDER" -name "squares-*.json.gz" ! -name "*-$DAILY_HOUR.json.gz" -mmin +$HOURLY_MINUTES -delete
