# Bundesliga Highlights React App

A dynamic React + TypeScript application that displays Bundesliga highlight teasers with customizable styling and content.

## Usage

```bash
npm install
npm run dev
```

## Query Parameters

- `headline` - Main headline text
- `team1` - External URL for first team logo (falls back to `/bull/` folder)
- `team2` - External URL for second team logo (falls back to `/bull/` folder)  
- `style` - Style variant: `variant1`, `variant2`, `variant3`, `variant4`
- `hl1`, `hl2`, `hl3`, `hl4` - Highlight line visibility (true/false)

## Example URL

```
http://localhost:5173/#/?headline=Matchday+5&team1=https://example.com/logo1.svg&team2=https://example.com/logo2.svg&style=variant1&hl1=true&hl3=true
```