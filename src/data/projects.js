/**
 * projects.js — Content data layer
 *
 * HOW TO ADD A PROJECT:
 *   1. Copy an existing entry in the relevant array.
 *   2. Fill in all required fields (marked with *required).
 *   3. Optional fields can be omitted or set to null.
 *   4. Run `npm run build` to verify no errors before deploying.
 */

// ─── Profile ─────────────────────────────────────────────────────────────────
// Displayed in the Hero/About section.
export const profile = {
  name: 'Brenda Bartolon',                          // *required — displayed as hero heading
  title: 'New Media Artist & Animator',    // *required — subtitle under name
  bio: `I am a 3D modeling and animation student pursuing a Bachelor's degree in New Media at
  UNC Asheville to deepen my skills in 3D modeling and animation for a career in animation and film. 
  While studying at the University of North Carolina Asheville, I developed a strong base in Maya, 
  Unreal Engine, and have completed a handful of projects ranging from building my own 3D environments 
  to making a demo for a game concept. One of my most recent projects, *Surveillance*, 
  required me to 3D model objects and work with others to bring our concept to life. It taught me 
  how to clearly communicate, iterate from critiques, and adapt to quick changes such as learning 
  new software, working on a new program, and working with collaborators on a tight schedule. 
  The 3D modeling program has prepared me to work as a 3D modeler, character rig artist, specialize 
  in environment design, and contribute to animated features and games.`,      // *required — short intro paragraph
  photoPath: '/assets/about-photo.jpg',    // *required — place photo in public/assets/
  email: 'brendabartolon10@gmail.com',             // *required — used in footer mailto link
  linkedIn: 'www.linkedin.com/in/brenda-bartolon', // *required — full LinkedIn profile URL
}

// ─── Skills ──────────────────────────────────────────────────────────────────
// Each entry has a category label and an array of tool/skill names.
export const skills = [
  {
    category: '3D & Modeling',
    items: ['Blender', 'Maya', 'ZBrush', 'Substance Painter', 'Marvelous Designer'],
  },
  {
    category: 'Rigging & Animation',
    items: ['Character Rigging', 'IK/FK Systems', 'Facial Blendshapes', 'Motion Capture Cleanup', 'Hand Keying'],
  },
  {
    category: 'Pipeline & Tools',
    items: ['Python (Maya API)', 'Adobe After Effects', 'DaVinci Resolve', 'Storyboard Pro', 'Git'],
  },
  {
    category: 'Real-Time & Web',
    items: ['Unreal Engine 5', 'Unity', 'Sketchfab', 'glTF / .glb'],
  },
]

// ─── 3D Models ───────────────────────────────────────────────────────────────
// Displayed as an interactive Sketchfab embed grid.
//
// sketchfabId: the model ID from the Sketchfab URL.
//   e.g. for https://sketchfab.com/3d-models/my-model-abc123 → "abc123"
// thumbnail: path relative to /public, or a full URL. Used as a fallback image.
export const models = [
  {
    id: 'model-1',
    title: 'Model 1  - "Title"',    // *required
    description: 'Description TBD.',    // *required
    sketchfabId: '66052922e8114573a2c51455c68183fa',    // *required — from your Sketchfab URL
    thumbnail: '/assets/thumbnails/model-1.jpg',    // optional — shown before embed loads
  },
  {
    id: 'model-2',
    title: 'Model 2 - "Title"',
    description: 'Description TBD.',
    sketchfabId: 'REPLACE_WITH_SKETCHFAB_MODEL_ID',
    thumbnail: '/assets/thumbnails/model-2.jpg',
  },
]

// ─── 3D Rigs ─────────────────────────────────────────────────────────────────
// Displayed as a hybrid layout: Sketchfab viewer (mesh) + YouTube breakdown video.
//
// sketchfabId: same as models above — the rigged mesh on Sketchfab.
// breakdownVideoId: YouTube video ID of the rigging breakdown/demo.
//   e.g. for https://www.youtube.com/watch?v=dQw4w9WgXcQ → "dQw4w9WgXcQ"
export const rigs = [
  {
    id: 'rig-1',
    title: 'Rig 1 - "Title"',    // *required
    description: 'Description TBD.',    // *required
    sketchfabId: 'REPLACE_WITH_SKETCHFAB_MODEL_ID',    // *required
    breakdownVideoId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID',    // *required
    thumbnail: '/assets/thumbnails/rig-1.jpg',    // optional
  },
  {
    id: 'rig-2',
    title: 'Rig 1 - "Title"',
    description: 'Description TBD.',
    sketchfabId: 'REPLACE_WITH_SKETCHFAB_MODEL_ID',
    breakdownVideoId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID',
    thumbnail: '/assets/thumbnails/rig-2.jpg',
  },
]

// ─── Animations ──────────────────────────────────────────────────────────────
// Displayed as YouTube embed cards.
//
// youtubeId: the video ID from the YouTube URL.
//   e.g. for https://www.youtube.com/watch?v=dQw4w9WgXcQ → "dQw4w9WgXcQ"
// Use unlisted YouTube videos to keep the repo lightweight.
export const animations = [
  {
    id: 'anim-1',
    title: 'Animation 1 - "Title"',    // *required
    description: 'Description TBD.',    // *required
    youtubeId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID',     // *required
    thumbnail: '/assets/thumbnails/anim-1.jpg',     // optional
  },
  {
    id: 'anim-2',
    title: 'Animation 2 - "Title"',
    description: 'Description TBD.',
    youtubeId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID',
    thumbnail: '/assets/thumbnails/anim-2.jpg',
  }
]

// ─── Storyboards ─────────────────────────────────────────────────────────────
// Displayed as a panel thumbnail grid that opens a fullscreen lightbox.
//
// panels: array of image objects. Place images in public/assets/storyboards/.
//   src: path relative to /public (e.g. '/assets/storyboards/project-1/panel-01.jpg')
//   alt: descriptive alt text for accessibility
//
// animaticVideoId: optional YouTube video ID of the animatic. If present, a
//   video embed is shown below the panel grid.
export const storyboards = [
  {
    id: 'sb-1',
    title: 'Storyboard 1 - "Title"',    // *required
    description: 'Description TBD.',    // *required
    panels: [                                                 // *required — at least one panel
      { src: '/assets/storyboards/sb-1/panel-01.jpg', alt: 'Ex. Opening shot — wide exterior of the facility at dusk' },
      { src: '/assets/storyboards/sb-1/panel-02.jpg', alt: 'Ex. Character enters through a cracked door' },
      { src: '/assets/storyboards/sb-1/panel-03.jpg', alt: 'Ex. Close-up on the character\'s face, uncertain' },
      { src: '/assets/storyboards/sb-1/panel-04.jpg', alt: 'Ex. Wide shot of the interior — rows of dormant machines' },
      { src: '/assets/storyboards/sb-1/panel-05.jpg', alt: 'Ex. One machine flickers to life' },
      { src: '/assets/storyboards/sb-1/panel-06.jpg', alt: 'Ex. Character reaches out toward the light' },
    ],
    animaticVideoId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID', // optional — set to null if none
  },
  {
    id: 'sb-2',
    title: 'Storyboard 2 - "Title"',
    description: 'Description TBD.',
    panels: [
      { src: '/assets/storyboards/sb-2/panel-01.jpg', alt: 'Ex. Black screen — single point of light appears' },
      { src: '/assets/storyboards/sb-2/panel-02.jpg', alt: 'Ex. Light expands into a waveform' },
      { src: '/assets/storyboards/sb-2/panel-03.jpg', alt: 'Ex. Product reveal from waveform silhouette' },
      { src: '/assets/storyboards/sb-2/panel-04.jpg', alt: 'Ex. Logo lockup on clean background' },
    ],
    animaticVideoId: null, // no animatic for this one
  },
]
