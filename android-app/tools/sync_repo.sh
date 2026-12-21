#!/bin/bash
# Spiegelt die eigenständige Version ins Repository, ohne Android-Projekt und APK-Download anzufassen.
set -e
cd /home/user/trainingsplaner
find . -mindepth 1 -maxdepth 1 ! -name .git ! -name README.md ! -name .nojekyll ! -name android-app ! -name download -exec rm -rf {} +
cp -r /home/user/standalone/. .
