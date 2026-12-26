# Lit building: a WebGL scene for antonioarcher.com

Status: approved by Antonio. The hall is built and awaiting review. Size: a project.

## Why

Antonio finds the current portfolio "so basic and plain". The room in `index.html` (a Hack Club
RSVP page in this repo) "just feels so real", and they want a WebGL scene for their own site.

What makes that room feel real is its light: sun through openings, true shadows, light bouncing off
the floor and hanging in the air, a sun that follows the pointer, and people who walk in and sit.
The dither is how the light is printed. A dither filter over the existing pages would miss the point.

## Goals

- The homepage feels like a real, lit place within the first few seconds.
- The other main pages clearly belong to the same building.
- Visitors can still find, read and click everything they can today.

## Non-goals

- Rewriting the site's copy, project data or routes.
- Sound, game mechanics or free camera movement.

## This has failed if

- It reads as the RSVP page with the name swapped.
- Text or screenshots are harder to read than today.
- Scrolling stutters, or the site feels slower to use.

## Approaches considered

1. **A building (picked by Antonio).** Homepage is three rooms stacked down the page; main inner
   pages open with a lit strip. Most complete change; the homepage is rearranged around it.
2. **One room in the hero.** Quickest, but the page below would still feel plain.
3. **A Philadelphia street at dusk.** Most distinctive, but needs new geometry and night lighting,
   so it carries the most risk of not looking real.

## What gets built

### Homepage: three rooms, top to bottom

The page is a cutaway of a building. You see a floor's cut edge between rooms as you scroll.

| Room | In the scene | Real page content on top |
|---|---|---|
| 1. Hall | Tall gridded window and open door, sun across floorboards, chairs, people arriving | "Antonio Archer" painted on the wall; role, intro and both buttons |
| 2. Screening room | A projector throwing light on the wall, a few seated viewers, a side door | "Highlights" painted on the wall; the three current highlights, one large on the screen and all three selectable beside it |
| 3. Street level | Shop windows and a doorway, passers-by outside | "Featured Projects" painted on the wall; every featured project hung as a framed picture with title and text; "View All Projects" |

Skills, Education, Certifications and Experience follow below on the plain dark background. They
are long reading and stay as they are, apart from spacing where the building ends.

On phones each room stacks: painted heading, then content, then a band of floor and people below.
A room grows as tall as its content needs, and content never sits on top of people.

### Inner pages: a lit strip

Projects, Publications, About and Contact open with one short room, about 40% of the screen height,
with the page heading painted on its wall. Each has a different window and light direction, and a
small number of still figures. Individual project and publication pages, `/qr` and error pages do
not get a strip.

### Look

- Four inks: near-black for dark, a deep muted red for shade, cream for sunlight, and the site's
  bright red reserved for one figure (Antonio) and primary buttons. Shade and accent must stay
  distinguishable. Values are tuned by eye against the current CSS colors.
- Existing fonts stay: Bricolage Grotesque, Outfit, IBM Plex Mono.
- Hard surfaces use the Bayer pattern and air uses blue noise, as in `index.html`.
- The portrait and all project or highlight images stay clean and undithered. They are normal page
  images; the scene draws the frame, shadow and glow around them.

### Behavior

- The sun follows the pointer, or the last touch, gently.
- The hall fills with a few people on first load and then settles. The red figure is among them.
- Clicking a seated person makes them get up and leave. This is a bonus and is never needed to use
  the site.
- Choosing a highlight changes the picture on the projector screen. A normal link beside the screen
  opens the chosen highlight's page, so every current destination stays reachable.
- When nothing is moving, nothing is drawn.

## Constraints

- **Engine:** plain WebGL2, adapted from the engine in `index.html` into typed modules. The shaders
  and lighting carry over; room layout, furniture and page wiring are new. `three` is not used.
- **Next.js:** one client component owns the canvas and cleans up fully on route changes. Page
  content is still rendered on the server and is usable before the scene loads. The scene's code
  loads after the content, only on pages that use it.
- **Header:** the sticky header stays, and nothing important hides beneath it.
- **Text:** headings remain real, selectable HTML; the drawn heading replaces only their visible
  color, and only once the scene is running. Body text is always normal HTML with at least 4.5:1
  contrast; where the scene behind it is busy it gets a solid panel.
- **Anchors:** `/#highlights`, `/#projects` and `/#skills` keep working.
- **Reduced motion:** the scene is drawn fully settled, with no walking, sun movement or fades.
- **No WebGL2, or the context is lost:** a simple static drawing of the room, with all content shown.
  The same drawing shows while the scene loads, so there is no blank gap.
- **Accessibility:** the canvas is hidden from assistive technology. Every link and button is a
  real page element reachable by keyboard.
- **Performance:** no more than 30 scene updates a second except while scrolling; smooth scrolling
  on a recent mid-range phone; no layout shift when the scene starts.
- **Checks:** lint, type check and production build pass, as CI requires.

## Order of work

Work happens on a separate branch, because `production` is the main branch. Install dependencies
and confirm lint, type check and build pass before changing anything. Rooms 2 and 3 stay as today's
sections until Antonio approves the hall.

1. The engine and the hall, on the homepage. **Stop so Antonio can judge the feel.**
2. The screening room and street level.
3. The inner-page strips.
4. Fallbacks verified, then phone, keyboard, reduced-motion and performance checks.

Reduced motion and the no-WebGL fallback are built with the engine in step 1, not added at the end.

## Left to the builder

Module boundaries, exact dimensions, ink values, furniture and window shapes, figure count, timing,
and how highlights are selected on phones.

## Changes after the first review

- Antonio had `index.html` removed once its engine was ported; mentions of it here are history.
- The portrait moved from the hall to the About page, and the hall's window widened.

## Calls made on Antonio's behalf

- Room 2 uses the site's current highlights (Phantom, the valedictorian speech, RustySound). The
  sketch Antonio picked from named Phantom, Stardance and Capitol, which was a mistake in the sketch.
- The one red figure represents Antonio.
- Individual project and publication pages stay as they are.
- Skills and Experience stay outside the building.
