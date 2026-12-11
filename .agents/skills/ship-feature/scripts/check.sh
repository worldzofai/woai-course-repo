#!/bin/bash
set -e
npm test
npm run lint --if-present
