# Mango Monkeys
A card battling game partly inspired by Bloons TD w/ mangos and other mechanics.

Play At: https://scripting-java.github.io/TerraMango

# Objective:
Build a team of strong monkeys, grow your mango orchard to produce more mangos/second, and get the strongest modifier mangos to make your team the strongest.

## How To Play

### Top Heading
If you look at the top heading, you'll see three pieces of info. 
The mango count is how many mangos you have. If that drops below 0, which only happens during combat, you'll lose.
After that there's your production which is the number of mangos your orchard produces per second. To see your orchard, simply click on the orchard button and it'll open that menu.  
You can buy more trees, each at a cost of 25 mangos. 
Each tree produces 1 mango per second. 
Enemies eat your mangos.
Lastly, there's the modifier mango chance which is the chance that you get a modifier mango from your trees. 
As you'll see it's pretty low, so it's much better to just fight and battle for the modifiers.

### Team
If you open your team, you'll see your 3 monkeys.
To see the stats of your monkeys click on the arrow above their name. This will open the stats panel. 
There are some monkeys that are better than others. To get those, press select on the monkey you want to change, and click the spin button.
Spinning costs 20 mangos.
NOTE: To spin, you must select the monkey you want to spin on every pass because this way you don't accidentally spin something good.
You can figure out which ones are good and bad yourself(because there's also different attributes and modifiers that you can use to get the bad ones to be good.)

#### Attributes:
- Attack: How much (base) damage your monkey deals to the enemy
- Defense: Reduces the time between attacks. The more defense you have, the faster you can attack. There's acompplicated formula for this in attackInterval.ts
- Intelligence: influences how much damage your monkey deals. Think of it like a critical hit. Formula is in monkeyDamage.ts

#### Modifier Mangos
1. To equip a modifier mango, you must select a monkey with an empty slot(no mango equipped). If you want an empty slot, you must click unequip. 
2. Scroll down if needed and click on modifier inventory.
3. Click equip on the mango of your choosing.
4. Enjoy your buffs/nerfs?
(Hint: radioactive mangos might be the strongest...)

### Fighting
- Scroll down(if needed) to the current wave number & fight button.
- Press fight to begin the battle.
- REMEMBER: You will lose and have to restart if you run out of mangos so have lots of mangos before you go in. I would reccomend something like ~100*waveNumber(this might be overkill but you will have almost no chance of losing)
- There are more enemies with each wave so keep that in mind.
- After you've clicked fight, you'll see a state of Battling and the current enemy you're fighting. Click the attack button as fast and as soon as possible to deal damage to the enemy.
- Depending on your team, you'll do a certain amount of damage. 
- You have to keep clicking attack until you kill all enemies in the wave. New enemies automatically show once the old one is killed.
- Enemy probabilities are different and tanky ones are the hardest.
- Enemies will get harder every wave(hp increases)
- Keep in mind that there is a cooldown on attacks(scales w/ defense so higher defense = lower cooldown)
- When the button is a light color, click it to attack. When the button is dark, you need to wait for the cooldown to finish. It's a strategy game because while you do need to click, the amount of damage and your cooldown is solely dependent on your monkeys.
- That's it! There aren't a lot of actions right now, so if you keep clicking through the game, you'll eventually find out how to win.


## Built With
I used React w/ Typescript for this project because that is what I'm trying to learn and get better at. 
I built this because I do want to get better at Typescript and making games like this is fun.

## Running Locally
If you want to run this locally, download the files from repo or use git clone.
You'll need node and git to use git clone, or you could download straight from github.
After downloading, go in that directory, and run:
1. npm install -> might not need it depending on device(but you should)
2. npm run dev -> go to the url it gives you and play the game there
Or you could visit the github pages link.