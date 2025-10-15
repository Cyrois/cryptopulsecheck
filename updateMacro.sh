#!/bin/bash

python3 capture_chart.py
nvm use
npm run generate
firebase deploy
