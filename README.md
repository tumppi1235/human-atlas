# Human Atlas

Explore a 3D musculoskeletal model with English and Finnish labels. A physiotherapist can show a joint, hide tissue, highlight a structure, or sketch on the screen. The simplified male model has one static pose and has not been clinically validated. Use it for education and verify anatomical labels against a reference.

## Opening the viewer

- For a phone, use the deployed site in a browser with WebGL 2. Tap the layers icon for muscle, bone and joint visibility or a joint close-up. Drag with one finger to rotate. Pinch to zoom and drag with two fingers to pan.
- For offline use, download [Human-Atlas.html](./Human-Atlas.html) and open it directly in a WebGL 2 browser. Some phone file preview apps cannot run JavaScript.
- For Blender or another glTF editor, download [Human-Atlas.glb](./Human-Atlas.glb). It contains 1,171 named meshes. A single structure can include multiple meshes.

Left and right refer to the model. The starting view hides the muscles on the model’s right side. Tap any structure to see its name. The X-ray highlight can appear through overlying tissue. Colors are illustrative. Drawings clear on leaving drawing mode.

## Exploring a joint

Open the layers panel and choose a joint, then tap **Explode**. Drag the separation slider and tap a structure to inspect it. On a phone, expand the bar with the selected name to open the full description. Tap the strategy name at the bottom to adjust the layout. Use **Reassemble** to return to 0% or **×** to leave the exploded view. On a keyboard, **E** switches modes.

| Strategy | Behaviour |
| --- | --- |
| Smart | Separates body groups or spreads the tissues around a joint. |
| Structural | Places the skeleton, joint structures and muscles side by side. |
| Hierarchical | Moves bones first, followed by connective tissues and muscles. |
| Focus | Holds a selected part in its original position and moves nearby structures away. |
| Maximum visibility | Spreads projected groups in the current camera view. Choose it again after rotating to update the layout. |

Use the settings to choose depth, direction, speed and spacing. Lock selection keeps a selected structure at its resting position. Overlap reduction is approximate. It preserves any explicit axis or radial constraint. Optional connection lines trace representative offsets for up to 72 groups. They do not indicate anatomical attachments, injury or possible movement. Explosion mode initially shows both sides of the enabled layers. The original model and its GLB retain a single static pose.

## Detail and accuracy

The nine bilateral joint close-ups link to related muscles and tendons. Selected structures have plain-language notes and reference links in English and Finnish. Notes cover 720 meshes, including left and right versions of the same structures. Other parts display their existing labels. Joint groupings include nearby structures and stabilizers. Consult the linked references for precise attachments and functions.

The surface pass removes duplicated faces and interpolates a finer surface on 174 joint meshes. It preserves original vertex positions and open boundaries. The additional triangles smooth the rendered contours and provide no new anatomical measurements. Some simplified source meshes remain very thin. See [the refinement code](./surface.js), [regional groupings](./anatomy.mjs), and [notes with references](./anatomy-details.js).

## Local development

Use Node.js 22.12 or newer and npm.

```sh
npm install
npm run build
npm test
```

Serve the project root using a local HTTP server to test the web entry point. The build reads `template.html`, bundles the viewer and generates `index.html`, `atlas.min.js`, the offline viewer and the combined GLB. The web entry point loads the two compressed GLBs and ambient occlusion data in parallel. Run `npm run bake` before rebuilding if changing the source meshes. Tests check the geometry, side assignments, joint regions, draw groups, authentication and asset access.

## Vercel

Use the Other framework preset. The deployment builds and tests the project, copies only the web viewer and its required assets into `dist/`, and creates a fresh server-only signing key. Configure the **ATLAS_LOGIN** secret as a username and password separated by a colon. Never commit credentials or the generated signing key. Unconfigured deployments fail closed. Signed sessions last up to 12 hours and expire on redeployment. Open Help to sign out.

The login protects the Vercel deployment. This public repository and its standalone downloads remain accessible without signing in. The viewer does not require client records or save drawings to a server.

## Credits

The adapted model uses [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) and BodyParts3D via [ArianArsenal’s conversions](https://github.com/ArianArsenal/anatomy-explorer). The model is shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See [NOTICE.txt](./NOTICE.txt) for attribution and changes. DM Sans is distributed under the [SIL Open Font License](./assets/OFL.txt). The bundled viewer includes Three.js and meshoptimizer under the MIT license. Their notices are included in the viewer’s Help dialog.
