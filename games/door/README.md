![](https://raw.githubusercontent.com/ncase/door/gh-pages/thumbnail.png)

**Designed & developed by [Nicky Case](http://ncase.me/) in two-ish days.**

Thank you to my playtesters: Amber, Lana, Rio, Sakura.

All code and art dedicated to the public domain. 
If you'd like to help me keep making free, open-source playable silliness,
please check out [my Patreon!](http://patreon.com/ncase) Thank you. <3

---

**Asset Credits:**

* SFX Error: http://freesound.org/people/Autistic%20Lucario/sounds/142608/ (CC-BY)
* SFX Step: http://freesound.org/people/Phil25/sounds/208103/ (CC ZERO)
* SFX Ding: http://freesound.org/people/Aiwha/sounds/196106/ (CC-BY)
* SFX Rewind: http://freesound.org/people/kasa90/sounds/174363/ (CC ZERO)
* SFX Unlock: http://freesound.org/people/keweldog/sounds/181140/ (CC ZERO)

---

# How it works

*These notes were added by LittoYeo for this copy of the game. They aren't part of Nicky Case's original README.*

The game is plain JavaScript, with no framework or game engine. The page has four `<canvas>` elements (one for the intro and one for each level), and the script redraws them many times a second. The only library is SoundJS, for the sound effects. Nearly everything is in [js/game.js](js/game.js).

## Overview

### The game loop

Most games repeat two steps: update the state, then draw it.

```js
setInterval(update,1000/30);     // move things, 30 times a second
requestAnimFrame(animloop);      // draw when the browser is ready
```

Keeping these apart means the character's speed doesn't depend on how fast the screen refreshes.

### Input

[js/Key.js](js/Key.js) doesn't move the character. It only records which keys are held, such as `Key.left = true`, and each update reads that. This makes movement smooth and allows diagonals.

### Stages

A `STAGE` number says what the game is doing, and the loop checks it to decide what to run:

| `STAGE` | What's happening |
|---|---|
| 0 | Intro |
| 1 | Playing the levels |
| 2 | Rewinding |
| 3 | Replaying, with the path drawn |
| 4 | Showing the message, then the end screen |

### The reveal

While you play, `recordFrame()` saves your position on every update. The game plays those frames backwards for the rewind, then forwards while drawing a red line behind the character. The obstacles are placed so that the only workable routes trace "I ♥ U".

Level 2 even cheats. If you go up and come back down the same side, which wouldn't draw a heart, the clock speeds up so you run out of time. This is in `Clock`.

### The personal message

There's no server or database. The message is stored in the link after the `#`, lightly scrambled by flipping one bit of each character, so "hi there" becomes `ih!uidsd`. That hides the surprise, but it isn't security, as anyone can reverse it.

## The `Peep` function

`Peep` is the character. It's a constructor: `new Peep(config.player, self)` builds one, and each level makes its own. It remembers its state, updates it 30 times a second, and draws it.

The snippets below are shortened, with comments added.

### State

```js
self.x, self.y              // position of its feet
self.vel = {x:0,y:0};       // speed in each direction
self.frame = 0;             // step in the walk cycle, 0 = standing
self.direction = 1;         // 1 faces right, -1 faces left
```

`self.` values are public. `swayVel` and `bounceVel` use `var`, so only code inside `Peep` can reach them.

### `update()`: work out what happens

**1. Keys become a direction**

```js
if(Key.left) dx-=1;
if(Key.right) dx+=1;        // same for up and down with dy
var dd = Math.sqrt(dx*dx+dy*dy);
self.vel.x += (dx/dd) * 2;
```

Holding right and down gives `(1, 1)`, which has a length of about 1.41. Dividing by that length (normalising) stops diagonal movement being 41% faster.

**2. Move, then apply friction**

```js
self.x += self.vel.x;
self.vel.x *= 0.7;
```

There's no explicit top speed. Each update adds 2 and then loses 30%, so the speed levels off by itself at about 6.7 pixels per update.

**3. Collide**

Every obstacle is a circle. The position is first kept inside the level's edges. Then, for each circle:

```js
var overlap = (circle.radius+5) - distance;
if(overlap>0){
	var ux = dx/distance;     // direction away from the centre
	self.x += ux*overlap;     // push out by exactly that much
}
```

Only the inward part of the movement is undone, so the character slides around a circle instead of sticking to it.

**4. Springs**

```js
self.sway += swayVel;
swayVel += ((-self.vel.x*0.08)-self.sway)*0.2;   // pull towards a target
swayVel *= 0.9;                                  // lose some energy
```

This makes the character lean back as it runs and wobble when it stops. `bounce` works the same way: stopping sets it to 0.8, a squash, and it springs back to 1.

### `draw()`: show it

```js
ctx.translate(x,y);                      // move the origin to the feet
ctx.rotate(self.sway);                   // lean
ctx.scale(self.direction,1);             // -1 mirrors the image
ctx.scale(1/self.bounce, self.bounce);   // shorter means wider
ctx.drawImage(images.peep,-25,-100,50,100);
```

- **One image:** there's no walking animation. The hop comes from the `bouncy` list, which gives a height for each step of the cycle. The lean, flip and squash are all transforms of the same picture.
- **Feet at the origin:** the image is drawn upwards from `(0, 0)`, so it tilts and squashes from the ground, not from its middle.
- **`save()` and `restore()`:** these wrap the drawing so the transforms don't affect whatever is drawn next.

`drawShadow()` draws a flattened circle at ground level that shrinks as the character hops. That is what makes the hop look like height rather than movement up the screen.

## Things to try

Make these changes in [js/game.js](js/game.js):

- **Ice:** change `0.7` to `0.9` in the two `self.vel` lines of `Peep`.
- **More or less time:** change a level's `countdown` in `LEVEL_CONFIG`.
- **No feel:** comment out the `ctx.rotate(self.sway)` and `ctx.scale(1/self.bounce, self.bounce)` lines. The rules are identical, but the character feels stiff.

To play your version, run `bundle exec jekyll serve` from the top folder of the site and open <http://127.0.0.1:4000/games/door/>.
