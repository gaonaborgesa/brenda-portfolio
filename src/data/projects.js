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
  to making a demo for a game concept. One of my most recent projects, "Surveillance", 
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
    items: ['Maya'],
  },
  {
    category: 'Rigging & Animation',
    items: ['Character Rigging', 'IK/FK Systems'],
  },
  {
    category: 'Pipeline & Tools',
    items: [ 'Adobe After Effects', 'Git'],
  },
  {
    category: 'Real-Time & Web',
    items: ['Unreal Engine 5', 'Sketchfab'],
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
    title: '"Halloween Snoopy" (2025)',    // *required
    description: 'This project focused on recreating a vintage Snoopy toy in 3D. The main goal was to capture the look of the all-plastic toy, specifically contrasting the green face mask with the cream-colored body. Technically, the biggest challenge was building the face mask. It required careful topology management to create a seamless transition between the snout and the head. I spent a lot of time generating a clean, undistorted UV map because the hand-painted facial features—like the stitched mouth and eyebrows—needed to project accurately without warping. For the final render, I used dramatic directional lighting to emphasize the plastic sheen and cast a sharp shadow, which highlights the toy\'s sculptural form.',    // *required
    sketchfabId: '66052922e8114573a2c51455c68183fa',    // *required — from your Sketchfab URL
    thumbnail: '/assets/thumbnails/model-1.jpg',    // optional — shown before embed loads
  },
  {
    id: 'model-2',
    title: '"Pixel Pumpkin Delivery Robot" (2025)',
    description: 'The goal of this project was to model a delivery robot, then creatively stylize it, leading me to design a vehicle with a Minecraft-inspired pumpkin skin. The main technical challenge was balancing the blocky, voxel-based aesthetics with the mechanical structure of the robot, which required clean, simple topology and a careful UV layout to ensure the textures applied smoothly without stretching. I decided to lean heavily into the game-inspired look by using flat colors and sharp geometric edges, rather than realistic materials. The most engaging part of the process was modeling the face on the front—incorporating bright yellow eyes and a lightbar nose—to give the machine a distinct personality. For the final render, I used a matching checkered floor and bright, even lighting to emphasize the geometric shadows and highlight the vibrant orange and brown color palette.',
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
    title: 'Character Rig (2026)',    // *required
    description: 'This project involved designing an original character, building a functional rig, and creating a fishing pole prop alongside a set of facial expressions. The main technical challenge was skinning and weight painting—ensuring the joints deformed cleanly, especially around the shoulders and hips, without collapsing or pinching. I made a deliberate decision to keep the character’s silhouette simple and readable, which made the rigging process more manageable and helped the facial expressions stand out. For the facial expressions, I built blend shapes to cover a range of emotions, then tested them with the rig to confirm everything worked together. The final result demonstrates a fully poseable character with clean deformation, and expressive facial controls ready for animation.',    // *required
    sketchfabId: 'REPLACE_WITH_SKETCHFAB_MODEL_ID',    // *required
    breakdownVideoId: 'DIGMPg22A-Q',    // *required
    thumbnail: '/assets/thumbnails/rig-1.jpg',    // optional
  }
  // {
  //   id: 'rig-2',
  //   title: 'Rig 2 - "Title"',
  //   description: 'Description TBD.',
  //   sketchfabId: 'REPLACE_WITH_SKETCHFAB_MODEL_ID',
  //   breakdownVideoId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID',
  //   thumbnail: '/assets/thumbnails/rig-2.jpg',
  // },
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
    title: '"Casablanca" (2026)  - Dialogue',    // *required
    description: 'This project involved animating a dialogue scene using audio clips, specifically the "of all the gin joints" line from Casablanca. The goal was to pick an online rig that suited the scene and animate both body and facial movements to sync as closely as possible to the audio while matching the mood of the dialogue. I chose a Mr. Button rig because its exaggerated, slightly cartoonish proportions felt like a fun contrast to the dramatic, classic line. The main challenge was lip-syncing and timing the facial expressions. I also focused on body language—weight shifts and gesture timing—to give the character a believable emotional arc. The final result is a performance that syncs cleanly to the audio and captures the mood of the original scene.',    // *required
    youtubeId: '4mBvxoVf8co',     // *required
    thumbnail: '/assets/thumbnails/anim-1.jpg',     // optional
  },
  {
    id: 'anim-2',
    title: '"I Was Adorable Once" (2026) - Dialogue',
    description: 'This project involved animating a dialogue scene using a clip from The Birdcage, specifically the "I was adorable once" line. The objective was to choose an online rig that fit the scene and then animate both body language and facial expressions to sync as closely as possible to the audio. I chose a Tom and Jerry rig because its exaggerated, slapstick style offered a fun contrast to the character\'s more earnest, comedic delivery in the clip. The main challenge was matching the lip-sync and timing so the performance felt natural rather than stiff, which required scrubbing the audio frame by frame to hit the right phonemes and emotional beats. I also focused on subtle body mechanics—shifts in posture and gesture timing—to sell the character\'s personality. The final result is an expressive performance that syncs well to the audio and captures the comedic tone of the original scene.',
    youtubeId: 'lcgU8BmkEi0',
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
      { src: '/assets/storyboards/sb-1/panel-01.jpg', alt: '1/6 panel description. TBD.' },
      { src: '/assets/storyboards/sb-1/panel-02.jpg', alt: '2/6 panel description. TBD.' },
      { src: '/assets/storyboards/sb-1/panel-03.jpg', alt: '3/6 panel description. TBD.' },
      { src: '/assets/storyboards/sb-1/panel-04.jpg', alt: '4/6 panel description. TBD.' },
      { src: '/assets/storyboards/sb-1/panel-05.jpg', alt: '5/6 panel description. TBD.' },
      { src: '/assets/storyboards/sb-1/panel-06.jpg', alt: '6/6 panel description. TBD.' },
    ],
    animaticVideoId: 'REPLACE_WITH_YOUTUBE_VIDEO_ID', // optional — set to null if none
  }
  // {
  //   id: 'sb-2',
  //   title: 'Storyboard 2 - "Title"',
  //   description: 'Description TBD.',
  //   panels: [
  //     { src: '/assets/storyboards/sb-2/panel-01.jpg', alt: '1/4 panel description. TBD.' },
  //     { src: '/assets/storyboards/sb-2/panel-02.jpg', alt: '2/4 panel description. TBD.' },
  //     { src: '/assets/storyboards/sb-2/panel-03.jpg', alt: '3/4 panel description. TBD.' },
  //     { src: '/assets/storyboards/sb-2/panel-04.jpg', alt: '4/4 panel description. TBD.' },
  //   ],
  //   animaticVideoId: null, // no animatic for this one
  // },
]
