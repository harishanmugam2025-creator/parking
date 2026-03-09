# Deployment Guide

Strategies for hosting the various platforms.

## Backend → Render

- Web service hosting on Render.
- Connect GitHub repo for automatic CI/CD on the `main` branch.
- Environment variables configured in the Render dashboard.

## Web Admin → Vercel

- Next.js / React app hosted on Vercel.
- Edge caching and easy deployments.

## Database → Supabase

- Managed PostgreSQL database.
- Provides easy connection pooling via pgBouncer.
- Optional use of Supabase Auth and Storage (or alternative like Cloudinary for photos).

## Mobile → Expo Application Services (EAS)

- Build Android (`.apk` / `.aab`) and iOS (`.ipa`) via Expo EAS Build.
- Publish Over-The-Air (OTA) updates for minor Javascript changes.
- Submit to App Store / Google Play using EAS Submit.
