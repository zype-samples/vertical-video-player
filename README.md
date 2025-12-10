# Vertical Video Player with Pause Ad Overlay

A responsive vertical (9:16 aspect ratio) video player built with Zype, featuring a customizable pause ad overlay system.

## Features

- **Responsive Vertical Video Player**: Optimized for 9:16 aspect ratio (vertical/portrait orientation)
- **Dynamic Video ID Support**: Configure via `config.js` or URL parameter
- **Pause Ad Overlay**: Displays a promotional image when the video is paused
- **User-Controlled Ad Display**: Users can hide the pause ad during a pause session
- **Smart Ad Display Logic**: Pause ad only appears after the user has started playback (not during initial loading)
- **Modern UI**: Clean, responsive design with drop shadows and smooth transitions

## File Structure

```
vertical/
├── vertical.html      # Main HTML file
├── styles.css         # All CSS styles
├── scripts.js         # JavaScript functionality
├── config.js          # Video player configuration (ID, API key, autoplay, controls)
├── promo.png          # Pause ad image
└── README.md          # This file
```

## Setup

1. **Configure the Video Player Settings**

   Edit `config.js` and set your video player configuration:

   ```javascript
   const video_id = 'your-video-id-here';
   const api_key = 'your-api-key-here';
   const autoplay_enabled = true;  // Set to false to disable autoplay
   const controls_enabled = true;  // Set to false to hide player controls
   ```

2. **Customize the Pause Ad Image**

   Replace `promo.png` with your own pause ad image, or update the image source in `vertical.html`:

   ```html
   <img src="your-image.png" alt="Paused" />
   ```

3. **Deploy**

   Serve the files from a web server. The player requires:
   - `config.js` to be loaded before `scripts.js`
   - All files to be accessible via HTTP/HTTPS

## Usage

### Basic Usage

Simply open `vertical.html` in a browser. The player will use the video ID specified in `config.js`.

### Dynamic Video ID via URL Parameter

You can override the default video ID by passing a `vid` parameter in the URL:

```
vertical.html?vid=another-video-id
```

The player will:
- Use the `vid` parameter if provided and not null
- Fall back to the `video_id` from `config.js` if `vid` is not provided

### Example URLs

```
# Uses video_id from config.js
vertical.html

# Uses the specified video ID
vertical.html?vid=68f7a8d6f93bd5efd2877a31

# Empty vid parameter falls back to config.js
vertical.html?vid=
```

## How It Works

### Player Initialization

1. `config.js` is loaded first, defining the default `video_id`
2. `scripts.js` contains a `resolveVideoId()` function that:
   - Checks for a `vid` URL parameter
   - Falls back to `config.js` value if no parameter is found
3. The player is dynamically initialized with the resolved video ID

### Pause Ad Overlay

- **Display Logic**: The pause ad only appears after the user has clicked play at least once and then pauses
- **Hide Functionality**: Users can click the "hide ad" button in the top-right corner to dismiss the ad during that pause session
- **Reset Behavior**: When playback resumes and the user pauses again, the ad will reappear (unless hidden again)

### Event Handling

The player listens for Zype postMessage events:
- `zype:play` - Hides the overlay and tracks that playback has started
- `zype:pause` - Shows the overlay (only if playback has started)

## Customization

### Styling

Edit `styles.css` to customize:
- Player dimensions and positioning
- Pause overlay size and position
- Hide button appearance
- Drop shadow effects
- Responsive breakpoints

### Pause Ad Image

The pause ad image (`promo.png`) is displayed at:
- 90% width of the player
- 80% height of the player (leaving 15% bottom margin for player controls)
- Centered with a drop shadow effect

### Hide Button

The hide button is positioned:
- Above the pause ad image
- Aligned to the right edge
- Styled as a rounded button with hover effects

## Technical Details

### Dependencies

- **Zype Player**: Embedded via script tag from `player.zype.com`
- **No external CSS/JS frameworks**: Pure vanilla JavaScript and CSS

### Browser Support

- Modern browsers with postMessage API support
- Responsive design works on mobile and desktop

### API Key

The Zype player embed URL includes an API key. To use your own:
1. Update the `api_key` constant in `config.js`
2. The API key will be automatically used when initializing the player

## Configuration Options

### config.js

```javascript
const video_id = 'your-default-video-id';
const api_key = 'your-api-key-here';
const autoplay_enabled = true;  // Enable/disable autoplay (default: true)
const controls_enabled = true;  // Show/hide player controls (default: true)
```

**Required Configuration:**
- `video_id` - Your Zype video ID (required)
- `api_key` - Your Zype API key (required)

**Optional Configuration:**
- `autoplay_enabled` - Set to `true` to automatically start playback when the player loads, or `false` to require user interaction (default: `true`)
- `controls_enabled` - Set to `true` to show player controls (play, pause, volume, etc.), or `false` to hide them (default: `true`)

If `autoplay_enabled` or `controls_enabled` are not defined in `config.js`, they will default to `true`.

### URL Parameters

- `vid` - Override the default video ID (optional)

## Troubleshooting

### Player Not Loading

- Verify `config.js` is loaded before `scripts.js`
- Check that both `video_id` and `api_key` are defined in `config.js`
- Verify `autoplay_enabled` and `controls_enabled` are set to boolean values (`true` or `false`)
- Check browser console for JavaScript errors
- Ensure the video ID is valid and accessible
- Verify the API key is correct and has proper permissions

### Pause Ad Not Showing

- Check browser console for event logs
- Verify the `zype:pause` event is being received
- Ensure playback has started (ad won't show on initial load pause)

### Image Not Displaying

- Verify `promo.png` exists in the same directory
- Check file permissions
- Update the image path in `vertical.html` if needed

## License

This project is part of the Zype player integration.

