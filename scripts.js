
const pauseOverlay = document.getElementById('pauseOverlay');
const hideButton = document.getElementById('hideButton');
const playerContainer = document.getElementById('zype-player-container');
let overlayManuallyHidden = false;
let hasPlaybackStarted = false; // Track if user has started playback

// Resolve video id from query param `vid` or fallback to config.js value
function resolveVideoId() {
  const params = new URLSearchParams(window.location.search);
  const vidParam = params.get('vid');
  if (vidParam && vidParam.trim()) {
    return vidParam.trim();
  }
  if (typeof video_id !== 'undefined' && video_id) {
    return video_id;
  }
  console.error('video_id is not defined in config.js and no vid param was provided');
  return null;
}

// Initialize the Zype player using the resolved video id
function initPlayer() {
  if (!playerContainer) return;
  const resolvedId = resolveVideoId();
  if (!resolvedId) return;

  playerContainer.id = 'zype_' + resolvedId;

  // Check if api_key is defined in config.js
  if (typeof api_key === 'undefined') {
    console.error('api_key is not defined in config.js');
    return;
  }

  // Resolve autoplay/controls flags; default to true if not provided
  const autoplayFlag = (typeof autoplay_enabled !== 'undefined') ? autoplay_enabled : true;
  const controlsFlag = (typeof controls_enabled !== 'undefined') ? controls_enabled : true;

  const script = document.createElement('script');
  script.src = 'https://player.zype.com/embed/' + resolvedId + '.js?api_key=' + api_key + '&autoplay=' + String(autoplayFlag) + '&controls=' + String(controlsFlag);
  script.type = 'text/javascript';
  playerContainer.parentNode.insertBefore(script, playerContainer.nextSibling);
}

// Ensure button text is set correctly
if (hideButton) {
  hideButton.textContent = 'hide ad';
}

// Handle hide button click
hideButton.addEventListener('click', function(e) {
  e.stopPropagation();
  pauseOverlay.classList.remove('show');
  pauseOverlay.style.display = 'none';
  overlayManuallyHidden = true;
  console.log('Pause overlay manually hidden by user');
});

// Debug: Log all messages to see what we're receiving
window.addEventListener('message', function(message) {
  
  // Verify the message is from Zype

    try {
      const data = JSON.parse(message.data);
      console.log('Parsed event data:', data);
      
      // Handle zype:play event - mark that playback has started
      if (data.event === 'zype:play') {
        console.log('zype:play detected - marking playback as started');
        hasPlaybackStarted = true;
        pauseOverlay.classList.remove('show');
        pauseOverlay.style.display = 'none';
        overlayManuallyHidden = false; // Reset flag when play resumes
      }
      
      // Handle zype:pause event - only show overlay if user has started playback
      if (data.event === 'zype:pause') {
        console.log('zype:pause detected');
        if (hasPlaybackStarted) {
          console.log('Playback has started - showing overlay');
          // Reset the manually hidden flag when pause event occurs
          overlayManuallyHidden = false;
          pauseOverlay.classList.add('show');
          // Force display with inline style as backup
          pauseOverlay.style.display = 'flex';
          pauseOverlay.style.zIndex = '999999';
          console.log('Overlay display:', window.getComputedStyle(pauseOverlay).display);
          console.log('Overlay z-index:', window.getComputedStyle(pauseOverlay).zIndex);
        } else {
          console.log('Playback has not started yet - not showing overlay');
        }
      }
    } catch (e) {
      //console.log('Error parsing message:', e, 'Raw data:', message.data);
    }
}, false);

// Kick off player initialization after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPlayer);
} else {
  initPlayer();
}

// Test function - call this in console to verify overlay works
window.testOverlay = function() {
  console.log('Testing overlay visibility...');
  pauseOverlay.style.display = 'flex';
  pauseOverlay.style.zIndex = '999999';
  pauseOverlay.classList.add('show');
  console.log('Overlay should now be visible. Check the page.');
};

