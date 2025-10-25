# Punter613 Repair AI - APK Build Guide

## 1) Install dependencies
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android

## 2) Build React app
npm run build

## 3) Add Android platform (only first time)
npx cap add android

## 4) Copy web build into Android app
npx cap copy

## 5) Open Android Studio and build APK
npx cap open android

Then in Android Studio:
- Build -> Build Bundle(s)/APK(s) -> Build APK(s)
- Find APK in android/app/build/outputs/apk/debug/app-debug.apk
