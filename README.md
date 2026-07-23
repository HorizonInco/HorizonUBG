# HorizonUBG

An unblocked games site with a beautiful orange and yellow Horizon theme.

## Features

- **Home Page**: Animated navigation circles for Games, Apps, Watch, and Settings
- **Games Page**: Extendable games list (add games in the games folder)
- **Apps Page**: 8 popular apps in floaty squares that open in iframes
- **Watch Page**: Coming soon
- **Settings**: 
  - Multiple themes (Horizon, Sand & Sea, Earthy, Nightsky)
  - Background customization (Grid, Circles, Stripes, Waves, Stars, Larger Circles, Off)
  - ESC lock toggle for fullscreen mode
- **Loading Screen**: Shows loading animation when navigating
- **Responsive Design**: Works on all screen sizes

## Project Structure

```
HorizonUBG/
├── index.html
├── css/
│   ├── styles.css
│   ├── themes.css
│   └── animations.css
├── js/
│   ├── config.js
│   ├── theme.js
│   ├── background.js
│   ├── navigation.js
│   ├── apps.js
│   ├── games.js
│   ├── loading.js
│   └── main.js
├── json/
│   └── games.json
└── games/
    └── (add your games here)
```

## Usage

1. Open `index.html` in a web browser
2. Navigate using the animated circles on the home page
3. Customize your experience in Settings
4. Add games by creating files in the `games/` folder

## Adding Games

Games can be added to the `games/` folder and configured in `json/games.json`.