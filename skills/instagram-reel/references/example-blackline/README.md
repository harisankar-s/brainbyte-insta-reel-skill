# The blackline reel

The source of a 154 s developer explainer in the blackline look: sharding, replication, partitioning and clustering, told with one
train-booking database on a Tatkal morning. It was built before the look moved into the template, so it has its own copies of the
helpers that `bl.js` now exports (`D()`, `ap()`, `stream()`, `leader()`, the hook, captions, camera, follow card). The creator's
name, photo and logo are replaced with placeholders.

- `main.js`: all scenes. Read the scene you need, not the whole file.
  HOOK four word slams with an object each, a shuffle with scrambled labels and "?", problem tags, one database slams in and breaks
  into four · SETUP a phone booking screen, PNR tickets flying into one database · P1 huge table: the database grows into a tower of
  monthly discs, a scan laser, `PARTITION BY`, the oldest slice dropped · P2 too many reads: request streams, CPU gauges, timeouts,
  the database clones into replicas, the primary goes down and a replica takes the crown · P3 too many writes: Book Now storm, disk
  gauges over 100%, an India dot map, the database splits into four wedges that fly to their regions, the catch (fan-out query) ·
  P4 too many machines: twelve machines line up in a grid, a crash, the cluster frame, "your app sees one database", failover ·
  RECAP four glass rows with mini formations and the verbs · END save / share / follow, the white follow card, the mascot
- the HUD (`sHUD`): status keyframes `STAT`, metric keyframes `MET`, story clock `CLK`, problem slab → badge.
- `sfx-cues.py`: writes its `sfx.json` (149 cues) anchored to spoken phrases; a good model for any long reel.

Word indices in it (`W(119)`) and phrases (`T('so you shard')`) refer to that reel's voice, not yours.
