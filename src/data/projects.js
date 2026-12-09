/**
 * projects.js — Content data layer
 *
 *   - Optional fields can be omitted or set to null.
 *   - Run `npm run build` to verify no errors before deploying.
 */

// ─── Profile ─────────────────────────────────────────────────────────────────
// Displayed in the Hero/About section.
export const profile = {
  name: 'Brenda Bartolon',                          // *required 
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
  linkedIn: 'www.linkedin.com/in/brenda-bartolon' // *required — full LinkedIn profile URL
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
// Media priority in ProjectCard: sketchfabId → youtubeId → imageSrc
// See ProjectCard.jsx for more info
//
// sketchfabId: model ID from the Sketchfab URL
//   e.g. https://sketchfab.com/3d-models/my-model-abc123 → "abc123"
// youtubeId:   YouTube video ID
//   e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ → "dQw4w9WgXcQ"
export const models = [
  {
    id: 'model-1',
    title: '"Surveillance" (2026) - 3D Game Concept',    // *required
    description: 'This collaborative simulation game drops the player into an eerie gas station after their car breaks down, with a constant sense of being watched through surveillance, drawing on real-world references like Flock cameras to ground the unsettling atmosphere. As part of a three-person team, I handled 3D modeling and storyboarding - building assets in Maya. The biggest challenge was keeping the assets visually cohesive across the team while maintaining the oppressive, watched feeling the environment needed to convey. Organised through GitHub, the project combined Unreal Engine 5.8 for execution, FL Studio and Pixabay for sound, and Adobe Animate and Photoshop for character work.',
    // sketchfabId: 'SKETCHFAB_MODEL_ID',    // Coming soon
    youtubeId: '2crJBd2nK34',
    imageAlt: 'Surveillance game concept — gas station environment render'
  },
  {
    id: 'model-2',
    title: '"Halloween Snoopy" (2025)',
    description: 'This project focused on recreating a vintage Snoopy toy in 3D. The main goal was to capture the look of the all-plastic toy, specifically contrasting the green face mask with the cream-colored body. Technically, the biggest challenge was building the face mask. It required careful topology management to create a seamless transition between the snout and the head. I spent a lot of time generating a clean, undistorted UV map because the hand-painted facial features—like the stitched mouth and eyebrows—needed to project accurately without warping. For the final render, I used dramatic directional lighting to emphasize the plastic sheen and cast a sharp shadow, which highlights the toy\'s sculptural form.',
    sketchfabId: '66052922e8114573a2c51455c68183fa',
    imageAlt: 'Halloween Snoopy — 3D render of vintage plastic toy'
  },
  {
    id: 'model-3',
    title: '"Pixel Pumpkin Delivery Robot" (2025)',
    description: 'The goal of this project was to model a delivery robot, then creatively stylize it, leading me to design a vehicle with a Minecraft-inspired pumpkin skin. The main technical challenge was balancing the blocky, voxel-based aesthetics with the mechanical structure of the robot, which required clean, simple topology and a careful UV layout to ensure the textures applied smoothly without stretching. I decided to lean heavily into the game-inspired look by using flat colors and sharp geometric edges, rather than realistic materials. The most engaging part of the process was modeling the face on the front—incorporating bright yellow eyes and a lightbar nose—to give the machine a distinct personality. For the final render, I used a matching checkered floor and bright, even lighting to emphasize the geometric shadows and highlight the vibrant orange and brown color palette.',
    // sketchfabId: 'SKETCHFAB_MODEL_ID',    // Coming soon
    youtubeId: 'K41DxcmYrKE',
    imageAlt: 'Pixel Pumpkin Delivery Robot — Minecraft-styled 3D model render'
  },
  {
    id: 'model-4',
    title: '"Ofrenda" (2025)',
    description: 'This project involved building a 3D environment with an open-ended brief that allowed for any location and visual style, which led me to create a scene based on the community Ofrenda. The main challenge was establishing a clear sense of place and scale, which required careful blockout and composition to arrange the props so the space felt lived-in rather than empty. The workflow involved modeling the environment elements, setting up materials, and using lighting to draw the eye through the scene.',
    // sketchfabId: 'SKETCHFAB_MODEL_ID',    // Coming soon
    youtubeId: null,
    imageSrc: '/assets/project-pics/Ofrenda.jpg',
    imageAlt: 'Ofrenda — 3D environment scene render'
  },
]

// ─── 3D Rigs ─────────────────────────────────────────────────────────────────
// Same media priority as models: sketchfabId → youtubeId → imageSrc
export const rigs = [
  {
    id: 'rig-1',
    title: 'Character Rig (2026)',    // *required
    description: 'This project involved designing an original character, building a functional rig, and creating a fishing pole prop alongside a set of facial expressions. The main technical challenge was skinning and weight painting—ensuring the joints deformed cleanly, especially around the shoulders and hips, without collapsing or pinching. I made a deliberate decision to keep the character’s silhouette simple and readable, which made the rigging process more manageable and helped the facial expressions stand out. For the facial expressions, I built blend shapes to cover a range of emotions, then tested them with the rig to confirm everything worked together. The final result demonstrates a fully poseable character with clean deformation, and expressive facial controls ready for animation.',    // *required
    // sketchfabId: 'SKETCHFAB_MODEL_ID',    // Coming soon
    youtubeId: 'DIGMPg22A-Q',
    imageAlt: 'Character rig — poseable 3D character with facial controls'
  },
  {
    id: 'rig-2',
    title: 'Lara Croft Rig (2026)',
    description: 'Coming soon.',
    // sketchfabId: 'SKETCHFAB_MODEL_ID',    // Coming soon
    youtubeId: null,
    imageSrc: '/assets/project-pics/LaraCroft_Rig.jpg',
    imageAlt: 'Lara Croft rig — rigging breakdown',
  },
]

// ─── Animations ──────────────────────────────────────────────────────────────
// Displayed as YouTube embed cards.
export const animations = [
  {
    id: 'anim-1',
    title: '"Casablanca" (2026)  - Dialogue',    // *required
    description: 'This project involved animating a dialogue scene using audio clips, specifically the "of all the gin joints" line from Casablanca. The goal was to pick an online rig that suited the scene and animate both body and facial movements to sync as closely as possible to the audio while matching the mood of the dialogue. I chose a Mr. Button rig because its exaggerated, slightly cartoonish proportions felt like a fun contrast to the dramatic, classic line. The main challenge was lip-syncing and timing the facial expressions. I also focused on body language—weight shifts and gesture timing—to give the character a believable emotional arc. The final result is a performance that syncs cleanly to the audio and captures the mood of the original scene.',    // *required
    youtubeId: 'NUM1nIj86N8',     // *required
    thumbnail: null,     // optional
  },
  {
    id: 'anim-2',
    title: '"I Was Adorable Once" (2026) - Dialogue',
    description: 'This project involved animating a dialogue scene using a clip from The Birdcage, specifically the "I was adorable once" line. The objective was to choose an online rig that fit the scene and then animate both body language and facial expressions to sync as closely as possible to the audio. I chose a Tom and Jerry rig because its exaggerated, slapstick style offered a fun contrast to the character\'s more earnest, comedic delivery in the clip. The main challenge was matching the lip-sync and timing so the performance felt natural rather than stiff, which required scrubbing the audio frame by frame to hit the right phonemes and emotional beats. I also focused on subtle body mechanics—shifts in posture and gesture timing—to sell the character\'s personality. The final result is an expressive performance that syncs well to the audio and captures the comedic tone of the original scene.',
    youtubeId: 'Id8lsIxIjtw'
  },
  {
    id: 'anim-3',
    title: 'Kite (2025) - Stop Motion',
    description: 'This collaborative stop-motion short followed a doughnut\'s trip to the beach to fly his kite. I helped across production: I helped develop the storyboard, then fabricated a fully working puppet for the film - which meant designing a build that could hold up to repeated posing and the small, deliberate movements stop motion demands. On set, I served as the animator and camera operator, which required tight coordination between frame-by-fram movement and camera placement to keep the action reading clearly. The biggest challenge was maintaining consistent motion and lighting across frames while keeping the puppets\'s performance lively. The process taught me how closely animation and cinematography depend on each other.',
    youtubeId: '0J4UPGkTJeM'
  }
]

// ─── Storyboards ─────────────────────────────────────────────────────────────
// Displayed as a panel thumbnail strip that opens a fullscreen lightbox.
// Animatic video (optional) is centered and above panels.
//
// panels: array of image objects
//   src: path relative to /public (e.g. '/assets/storyboards/project-1/panel-01.jpg')
//   alt: descriptive alt text for accessibility
//
// animaticVideoId: YouTube video ID of the animatic
export const storyboards = [
  {
    id: 'sb-1',
    title: '"Magic worm Animatic" (2025)',    // *required
    description: 'This project focused on storyboarding a short sequence. The final storyboard uses clear visual cues to guide the viewer through his discovery of the toy, building toward a moment of wanting.',    // *required
    panels: [                                                 // *required — at least one panel
      { src: '/assets/storyboards/sb-1/panel-01.jpg', alt: 'Panel 1/14' },
      { src: '/assets/storyboards/sb-1/panel-02.jpg', alt: 'Panel 2/14' },
      { src: '/assets/storyboards/sb-1/panel-03.jpg', alt: 'Panel 3/14' },
      { src: '/assets/storyboards/sb-1/panel-04.jpg', alt: 'Panel 4/14' },
      { src: '/assets/storyboards/sb-1/panel-05.jpg', alt: 'Panel 5/14' },
      { src: '/assets/storyboards/sb-1/panel-06.jpg', alt: 'Panel 6/14' },
      { src: '/assets/storyboards/sb-1/panel-07.jpg', alt: 'Panel 7/14' },
      { src: '/assets/storyboards/sb-1/panel-08.jpg', alt: 'Panel 8/14' },
      { src: '/assets/storyboards/sb-1/panel-09.jpg', alt: 'Panel 9/14' },
      { src: '/assets/storyboards/sb-1/panel-10.jpg', alt: 'Panel 10/14' },
      { src: '/assets/storyboards/sb-1/panel-11.jpg', alt: 'Panel 11/14' },
      { src: '/assets/storyboards/sb-1/panel-12.jpg', alt: 'Panel 12/14' },
      { src: '/assets/storyboards/sb-1/panel-13.jpg', alt: 'Panel 13/14' },
      { src: '/assets/storyboards/sb-1/panel-14.jpg', alt: 'Panel 14/14'}
    ],
    animaticVideoId: '74W71ybUers', // optional 
  }
]
