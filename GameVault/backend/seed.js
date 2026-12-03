import 'dotenv/config';
import mongoose from 'mongoose';
import Game from './src/models/Game.js';

const games = [
  { title:'Elden Ring', description:'An expansive fantasy action RPG set in the Lands Between.', genre:['RPG','Action'], platforms:['PC','PlayStation 5','Xbox Series S/X'], releaseDate:'2022-02-25', coverImage:'https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg' },
  { title:'Valorant', description:'A tactical 5v5 character-based shooter where precise gunplay meets unique agent abilities.', genre:['Shooter','Action'], platforms:['PC'], releaseDate:'2020-06-02', coverImage:'https://images.igdb.com/igdb/image/upload/t_cover_big/co2mvt.jpg' },
  { title:'Minecraft', description:'Explore, build and survive in an endlessly varied block-based world.', genre:['Adventure','Sandbox'], platforms:['PC','PlayStation 5','Xbox Series S/X','Nintendo Switch'], releaseDate:'2011-11-18', coverImage:'https://images.igdb.com/igdb/image/upload/t_cover_big/co1x7d.jpg' },
  { title:'Hades', description:'Defy the god of the dead as you hack and slash out of the Underworld.', genre:['Roguelike','Action'], platforms:['PC','PlayStation 5','Xbox Series S/X','Nintendo Switch'], releaseDate:'2020-09-17', coverImage:'https://images.igdb.com/igdb/image/upload/t_cover_big/co2n2l.jpg' },
  { title:'Cyberpunk 2077', description:'An open-world action-adventure RPG set in the dark future of Night City.', genre:['RPG','Action'], platforms:['PC','PlayStation 5','Xbox Series S/X'], releaseDate:'2020-12-10', coverImage:'https://images.igdb.com/igdb/image/upload/t_cover_big/co2i5v.jpg' },
  { title:'Forza Horizon 5', description:'Explore the vibrant open-world landscapes of Mexico in a festival of cars and racing.', genre:['Racing','Sports'], platforms:['PC','Xbox Series S/X'], releaseDate:'2021-11-09', coverImage:'https://images.igdb.com/igdb/image/upload/t_cover_big/co3wde.jpg' }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  for (const game of games) {
    await Game.updateOne({ title: game.title }, { $setOnInsert: game }, { upsert: true });
  }
  console.log('Starter games inserted (existing entries were preserved).');
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
