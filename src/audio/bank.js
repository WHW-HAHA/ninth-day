// Every sound of the game, one parameter file each. A new sound is a new file in assets/params plus a line here.
import cannon from '../../assets/params/sound.cannon.json';
import canister from '../../assets/params/sound.canister.json';
import rocket from '../../assets/params/sound.rocket.json';
import incoming from '../../assets/params/sound.incoming.json';
import rifle from '../../assets/params/sound.rifle.json';
import pistol from '../../assets/params/sound.pistol.json';
import mg from '../../assets/params/sound.mg.json';
import gun from '../../assets/params/sound.gun.json';
import strike from '../../assets/params/sound.strike.json';
import gatling_fire from '../../assets/params/sound.gatling_fire.json';
import gatling_motor from '../../assets/params/sound.gatling_motor.json';
import gatling_cases from '../../assets/params/sound.gatling_cases.json';
import reload_wick from '../../assets/params/sound.reload_wick.json';
import reload_rain from '../../assets/params/sound.reload_rain.json';
import reload_anvil from '../../assets/params/sound.reload_anvil.json';
import empty from '../../assets/params/sound.empty.json';
import supply_tick from '../../assets/params/sound.supply_tick.json';
import supply_done from '../../assets/params/sound.supply_done.json';
import blast_s from '../../assets/params/sound.blast_s.json';
import blast_m from '../../assets/params/sound.blast_m.json';
import blast_l from '../../assets/params/sound.blast_l.json';
import crash from '../../assets/params/sound.crash.json';
import ruin_crack from '../../assets/params/sound.ruin_crack.json';
import ruin_fall from '../../assets/params/sound.ruin_fall.json';
import ruin_land from '../../assets/params/sound.ruin_land.json';
import tower_hit from '../../assets/params/sound.tower_hit.json';
import acid from '../../assets/params/sound.acid.json';
import acid_hit from '../../assets/params/sound.acid_hit.json';
import horde from '../../assets/params/sound.horde.json';
import horde_cry from '../../assets/params/sound.horde_cry.json';
import boss_roar from '../../assets/params/sound.boss_roar.json';
import boss_step from '../../assets/params/sound.boss_step.json';
import rain from '../../assets/params/sound.rain.json';
import wind from '../../assets/params/sound.wind.json';
import drive_anvil_idle from '../../assets/params/sound.drive_anvil_idle.json';
import drive_anvil_go from '../../assets/params/sound.drive_anvil_go.json';
import drive_rain_idle from '../../assets/params/sound.drive_rain_idle.json';
import drive_rain_go from '../../assets/params/sound.drive_rain_go.json';
import drive_mule_idle from '../../assets/params/sound.drive_mule_idle.json';
import drive_mule_go from '../../assets/params/sound.drive_mule_go.json';
import drive_herd_idle from '../../assets/params/sound.drive_herd_idle.json';
import drive_herd_go from '../../assets/params/sound.drive_herd_go.json';
import drive_owl_hover from '../../assets/params/sound.drive_owl_hover.json';
import drive_owl_go from '../../assets/params/sound.drive_owl_go.json';
import feet from '../../assets/params/sound.feet.json';
import alarm from '../../assets/params/sound.alarm.json';
import light_on from '../../assets/params/sound.light_on.json';
import light_off from '../../assets/params/sound.light_off.json';
import click from '../../assets/params/sound.click.json';
import ping from '../../assets/params/sound.ping.json';
import dawn from '../../assets/params/sound.dawn.json';
import lost from '../../assets/params/sound.lost.json';
import flare from '../../assets/params/sound.flare.json';
import jet_pass from '../../assets/params/sound.jet_pass.json';
import jet_gun from '../../assets/params/sound.jet_gun.json';
import shell_in from '../../assets/params/sound.shell_in.json';
import blast_xl from '../../assets/params/sound.blast_xl.json';
import hmg from '../../assets/params/sound.hmg.json';
import chain from '../../assets/params/sound.chain.json';
import place_shanghai_night from '../../assets/params/sound.place_shanghai_night.json';
import place_shanghai_day from '../../assets/params/sound.place_shanghai_day.json';
import place_tokyo_night from '../../assets/params/sound.place_tokyo_night.json';
import place_tokyo_day from '../../assets/params/sound.place_tokyo_day.json';
import place_block8_night from '../../assets/params/sound.place_block8_night.json';
import place_block8_day from '../../assets/params/sound.place_block8_day.json';
import far_shanghai from '../../assets/params/sound.far_shanghai.json';
import far_tokyo from '../../assets/params/sound.far_tokyo.json';
import far_block8 from '../../assets/params/sound.far_block8.json';
import MIX from '../../assets/params/sound.mix.json';

export { MIX };
export const SOUNDS = [
  cannon, canister, rocket, incoming, rifle, pistol, mg, gun,
  strike, gatling_fire, gatling_motor, gatling_cases, reload_wick, reload_rain, reload_anvil, empty,
  supply_tick, supply_done, blast_s, blast_m, blast_l, crash, ruin_crack, ruin_fall, ruin_land, tower_hit, acid,
  acid_hit, horde, horde_cry, boss_roar, boss_step, rain, wind,
  feet, alarm, light_on, light_off, click, ping, dawn,
  lost,
  flare, jet_pass, jet_gun, shell_in, blast_xl,
  hmg, chain,
  drive_anvil_idle, drive_anvil_go, drive_rain_idle, drive_rain_go, drive_mule_idle, drive_mule_go, drive_herd_idle, drive_herd_go, drive_owl_hover, drive_owl_go,
];
/** What each city sounds like when nothing happens (C-107): a bed by night, a bed by day, and one thing far off now and then. Only the city that is played is baked: [...SOUNDS, ...placeSounds(city, day)]. */
export const PLACES = { shanghai: { night: place_shanghai_night, day: place_shanghai_day, far: far_shanghai }, tokyo: { night: place_tokyo_night, day: place_tokyo_day, far: far_tokyo }, block8: { night: place_block8_night, day: place_block8_day, far: far_block8 } };
export const placeSounds = (city, day) => { const p = PLACES[city] ?? PLACES.block8; return [day ? p.day : p.night, p.far]; };
/** Everything there is: for the listening page and the check. */
export const EVERY = [...SOUNDS, ...Object.values(PLACES).flatMap(p => [p.night, p.day, p.far])];
