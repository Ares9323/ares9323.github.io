---
layout: doc
title: "AccurateSky Documentation"
theme: unreal
hero_title: AccurateSky
hero_sub: "Documentation"
crumbs:
  - {name: Home, url: /}
  - {name: Unreal, url: /unreal/}
  - {name: AccurateSky, url: /unreal/AccurateSky/}
  - {name: Documentation}
---

# Accurate Sky
A real sky for Unreal Engine 5.5 and newer: the sun, moon, stars and planets sit where they really are for a date, a time and a place on Earth, and a full weather system (rain, snow, hail, sand, wind, lightning, wet surfaces, seasons) runs on top of it without frame rate drops.

Available on FAB soon.

## How to activate
* Open plugins
* Look for Accurate Sky
* Activate the checkbox
* Restart the editor

## Quick start
* In the Content Browser, enable "Show Plugin Content" and open the AccurateSky folder
* Drag **BP_AccurateSky** into your level. Place one per level
* Press Play. The sky follows the clock stored on the actor and the weather set in **Initial Weather**
* Everything below is a property on that actor (category "Accurate Sky") or on one of its components

The actor owns the Sky Atmosphere, the sun and moon lights, the Sky Light, the Volumetric Clouds, the Height Fog, the star field, the planet field and every weather component, and keeps them in sync.

## Time and location
The **Clock** property of the actor holds the whole astronomical clock.

* **UtcDateTime**: the current moment in UTC
* **LatitudeDeg** and **LongitudeDeg**: your place on Earth (north and east are positive)
* **TimeZoneHours**: the standard time zone offset
* **DaylightSavingsMode** and **DaylightSavingsRule**: off, or a rule. The default is the EU rule (last Sunday of March to last Sunday of October, 02:00, one hour)
* **TimeScale**: sky seconds per game second. 1 is real time, 0 freezes the clock
* **ClockResyncSeconds**: in multiplayer, how often the server corrects the clients (0 turns it off)
* **SetClockReplicated**: Blueprint function that sets the clock on the server and replicates it to every client

At runtime use the **Accurate Sky Time Subsystem**: SetClock, SetUtcDateTime, SetLocalDateTime, SetLocalTimeOfDay (0 to 24), SetLocation, SetTimeScale, GetClock, GetSkyState, GetLocalDateTime, IsDaylightSavingsActive.

The **Accurate Sky Astronomy Library** gives Blueprint functions for your own use: GetSunPosition, GetMoonState (with phase), LocalSiderealTimeDeg and RADecToUnit.

Light settings on the actor:
* **SunIlluminanceLux**: sun light above the horizon
* **MoonMaxIlluminanceLux**: moon light at full moon, scaled by the lit part of the disc

## Sun, moon, stars and planets
* The sun and moon positions come from the clock. The moon shows its real phase
* The **Star Field** component draws the catalog stars in a single draw call. **StarScale**, **SphereRadius** and **ReferenceMagnitude** tune how they look. The stars rotate with the local sidereal time and fade with daylight
* The **Planet Field** component adds Mercury, Venus, Mars, Jupiter and Saturn at their positions for the current date. **PlanetScale** sets their size. They share the star material, so no extra setup is needed
* **FindClosestPlanet** returns the planet nearest to a world direction, for "look at the planet" gameplay
* The **Constellation Detector** component tells you which of the 88 constellations the camera is looking at (events OnConstellationDetected and OnConstellationLost). It has **DetectionAngleDegrees**, **DetectionInterval**, **LookAtStarAngle** and debug drawing options

## Weather presets
Weather is a **Weather Preset** data asset. The plugin ships eight, in /AccurateSky/Weather/Presets:

* **DA_Weather_Clear**
* **DA_Weather_PartlyCloudy**
* **DA_Weather_Overcast**
* **DA_Weather_Fog**
* **DA_Weather_Rain**
* **DA_Weather_Thunderstorm**
* **DA_Weather_Snow**
* **DA_Weather_Sandstorm**

Each preset holds a **State** with these values (0 to 1 unless noted):

* CloudCoverage, CloudDensity
* FogDensity
* Rain, Snow, Dust (sand in the air)
* Hail: falls like rain but as ice stones, and leaves a little white cover on the ground
* Wetness
* LightningFrequency (strikes per minute)
* WindIntensity, WindDirectionDeg (0 to 360, where the wind comes from)
* SunDimming (light removed from the sun and moon)

By default the look (fog tint, storm darkness, saturation, contrast, exposure, vignette) is derived from the state. Turn off **bAutoLook** on a preset to author the **Look** by hand.

On the sky actor:
* **InitialWeather**: the weather when the level starts
* **SetWeatherReplicated(Preset, BlendSeconds)**: changes the weather on the server and replicates it to every client. A blend time of 0 applies it at once
* **FogDensityClear**, **FogDensityMax**, **FogInscatterLuminanceScale**: how the fog amount maps to the Height Fog
* **bUseBuiltInWeatherComponents**: turn it off if your own Blueprint adds its own rain, snow, hail, sand and lightning
* **WeatherParameters**: a Material Parameter Collection that receives the weather scalars (CloudCoverage, CloudDensity, FogDensity, Rain, Snow, Dust, Wetness, WindIntensity, WindDirectionDeg, SunDimming and more), so your own materials can read them

The **Accurate Weather Subsystem** is the runtime access point: SetWeather, SetWeatherState (a weather with no preset), GetWeatherState, GetTargetPreset, IsBlending, GetLook.

## Climate and seasons
A **Climate Preset** gives each season (Spring, Summer, Autumn, Winter) an average temperature, a daily temperature swing, a weighted table of weathers and an average duration.

* The demo climates are **DA_Climate_Temperate**, **DA_Climate_Desert** and **DA_Climate_Arctic**, in /AccurateSky/Weather/Climate
* Set one in **Climate** on the sky actor, or call **SetClimate** at runtime. Null turns the climate off. The property is not replicated: call SetClimate on every machine
* Season weights follow the clock's date and latitude (the southern hemisphere is shifted by half a year)
* Temperature follows the season and the hour of day (warmest at 15:00, coldest at 03:00)
* With a climate, rain turns to snow below -1 C, is sleet between -1 and 2 C, and stays rain above 2 C. Snow on the ground melts with temperature
* Without a climate the temperature is 15 C and rain stays rain
* Read the result with GetTemperatureC and GetSeasonWeights on the weather subsystem

### Weather scheduler
The **Weather Scheduler** component on the sky actor picks the next weather at random from the climate table of the current season.
* Off by default. Turn on **bEnabled**, or call **SetSchedulerEnabled**. Server only
* **Seed**: 0 gives a new sequence each run, any other value repeats the same sequence
* **BlendSeconds**: how long each change takes to blend in
* Setting the weather by hand restarts the wait before the next pick

## Wind
* Wind is **WindIntensity** and **WindDirectionDeg** of the weather state. Set them in a preset, or at runtime with **SetWeatherState** on the weather subsystem
* The wind drives the wind loop sound, a wind source for SpeedTree assets (they sway with it), and the wind scalars of the parameter collection for your own materials (including a scrolling offset that never jumps when the wind changes)
* Weather volumes can scale the wind (see below)
* **RainWindInfluence**, **SnowWindInfluence**, **HailWindInfluence** and **DustWindInfluence** (0 to 2, default 1) set how much the wind tilts each precipitation: 0 falls straight down, 1 is the default tilt, 2 doubles it. They blend between presets like the other fields

## Weather volumes and shelter
Place an **Accurate Weather Volume** to change the weather the viewer sees and hears inside an area. Sky, fog, lights and clouds stay global. Properties:

* **Mode**
  * Override: a preset replaces the weather inside
  * Shelter: rain, snow and dust are kept out and sounds are muffled, as under a roof
  * Scale: **RainScale**, **SnowScale**, **HailScale**, **DustScale** and **WindScale** multiply each channel
* **OverridePreset**: used by Override
* **Priority**: the higher one wins where volumes overlap
* **BlendDistance**: width of the fade outside the volume, in cm

Automatic shelter: the weather subsystem also checks for a roof over the camera while it rains, snows or blows. Use **SetAutoShelterEnabled** to turn it off and **SetShelterTraceChannel** to choose the collision channel (Visibility by default). Shelter eases in and out and never jumps. Read it with **GetShelter** or **GetLocalWeather**.

## Wet, snowy and sandy surfaces
Surfaces have memory: they get wet in seconds, collect puddles over minutes, gain snow while it snows, melt with temperature, and collect dust that rain washes off. The result is written to the parameter collection as SurfaceWet, SurfacePuddle, SurfaceSnow and SurfaceDust (read it in Blueprint with **GetSurfaceState**). A player who joins in the rain sees wet ground at once.

Use it in your own materials with the **MF_AccurateWeather_Surface** material function. It has static switches:
* **Puddles**
* **Ripples**
* **Snow**
* **Dust**
* **RoofMask**
* and a scalar **MaskBias**

Enable only the switches you need: a switch that is off costs nothing. **M_AccurateWeatherSurface_Example** shows the function hooked up.

### Nothing wet under roofs
Add one **Accurate Weather Mask Volume** around the area under which surfaces should mask themselves, then turn on **RoofMask** in the surface function.
* It captures the scene depth from above once at BeginPlay into the render target **RT_AccurateWeatherMask**, so no rain, puddles or snow show on surfaces with something over them
* Only one per level. A second one is ignored with a warning
* **bCaptureOnBeginPlay**: turn it off to capture only when you call **Refresh**. Call Refresh after roofs are moved or spawned
* Without a mask volume nothing is masked

## Sounds
The plugin ships no sound files: you assign your own.

* **Project Settings > Plugins > Accurate Sky**: default rain, wind, snow, hail and dust loops, and thunder (a general **ThunderSound**, plus **ThunderNear**, **ThunderMedium** and **ThunderFar** lists). Set the sounds once for the whole project
* Per sky actor: the **Weather Audio** component has its own RainLoop, WindLoop, SnowLoop, HailLoop and DustLoop slots. A slot that is empty uses the project setting. A set slot overrides it
* The loops must be set to looping on the sound asset
* **RainGain**, **WindGain**, **SnowGain**, **HailGain**, **DustGain**: volume at full weather
* **VolumeSmoothSeconds** and **ActivationThreshold**: how fast the loops fade and when they start
* **ShelteredLowPassHz** and **ShelteredVolume**: how muffled and quiet the loops get under a roof or in a Shelter volume
* The wind loop also changes pitch with the wind. A loop whose weather is gone fades out and stops, so a clear sky has no voice playing
* Sounds are cosmetic and not replicated: every client plays them from the replicated weather

## Lightning
The **Lightning** component fires while the weather's LightningFrequency is above 0: strikes land at random intervals in a ring around the camera, with a flash that lights the sky and clouds, a bolt and thunder.

* **BoltSystem**: the bolt Niagara system (the plugin ships NS_AccurateLightningBolt). Without it a strike is only flash and thunder
* **BranchCount**: branches drawn with each close strike, 0 to 6 (0 draws the main bolt only)
* **FarStrikeFraction**: chance that a strike is far away: the sky flashes and the thunder arrives seconds later
* **FarMinDistance**, **FarMaxDistance**, **MinDistance**, **MaxDistance**: strike distances in cm
* **FarFlashScale**: strength of a far flash
* **FlashIntensity**, **FlashRadius**, **FlashSeconds**: the flash light
* **ThunderSound**, **ThunderNear**, **ThunderMedium**, **ThunderFar**: thunder by distance. One is picked at random in its band. Empty lists use ThunderSound, then the project settings. Thunder arrives after the time sound needs to travel
* **OnLightningStrike** event: fires with the world location of each strike
* On the sky actor: **FlashMaxLux** (sky flash light) and **FlashSkyLightBoost** (extra sky light at full flash)

## Camera drops
Rain drops on the lens, shown only while rain actually reaches the camera.
* The **Camera Drops** component builds a post process at BeginPlay and switches it on only while the lens is wet. Dry, the pass does not exist for the renderer
* The lens wets in about half a second and dries over about four. Under a roof it dries
* **DropsMaterial**: the post process material (it reads the CameraDrops scalar). Replace it with your own if you like
* **bDisableOnMobile**: on by default
* **MinEffectsQuality**: the pass stays off below this effects quality (sg.EffectsQuality 0 to 4, default 2)
* **PostProcessPriority**: above the weather grade of the sky actor

## Performance notes
Accurate Sky is built to cost nothing when nothing changes.

* Nothing ticks without a reason: lights, fog, sky light and materials are written only when a value moves
* Rain, snow, sand and lightning use Niagara systems and a bolt that are loaded once at BeginPlay and then reused. Nothing is loaded or spawned during a weather change, so there are no hitches
* The local weather (volumes and shelter) is evaluated 10 times per second, and only while a weather volume is registered or the roof test is needed
* The roof test is 1 trace up and 4 diagonal traces from the camera, 5 times per second, and only while it rains, snows or blows. Turn it off with SetAutoShelterEnabled
* Weather sounds: one audio component per sound you assign. A loop with no weather is stopped. With no sound assigned the component does nothing
* The mask volume captures once, not every frame. Camera drops are off on mobile and at low effects quality
* Off by default: the weather scheduler, the climate (Climate is empty), the mask volume (none in the level) and every sound
* Multiplayer: the server replicates the clock and the weather preset. Each client computes the rest (surfaces, shelter, lightning, sounds)

## Demo map and keys
Open the demo map **AccurateSkyDemo** (/AccurateSky/Demo/Maps/AccurateSkyDemo) and press Play. The demo pawn (**BP_AccurateSkyDemoPawn**) has these keys:

* **1 to 8**: the eight weather presets (Clear, PartlyCloudy, Overcast, Fog, Rain, Thunderstorm, Snow, Sandstorm)
* **9**: noon
* **0**: night
* **T** and **Y**: time speed
* **Numpad 1, 2, 3**: climate Temperate, Desert, Arctic
* **Numpad 0**: climate off
* **Numpad + and -**: wind
