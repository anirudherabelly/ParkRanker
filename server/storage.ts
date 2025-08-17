import { type Park, type InsertPark, type Vote, type InsertVote } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Parks
  getAllParks(): Promise<Park[]>;
  getParkById(id: string): Promise<Park | undefined>;
  createPark(park: InsertPark): Promise<Park>;
  updateParkElo(id: string, elo: number, change: number): Promise<Park | undefined>;
  
  // Votes
  createVote(vote: InsertVote): Promise<Vote>;
  getTotalVotes(): Promise<number>;
}

export class MemStorage implements IStorage {
  private parks: Map<string, Park>;
  private votes: Map<string, Vote>;

  constructor() {
    this.parks = new Map();
    this.votes = new Map();
    this.initializeParks();
  }

  private initializeParks() {
    const nationalParks: Omit<Park, 'id'>[] = [
      { name: "Acadia", emoji: "🌊", state: "Maine", elo: 1500, change: 0, description: "Rocky coastline, granite peaks, and pristine lakes on Mount Desert Island." },
      { name: "American Samoa", emoji: "🏝️", state: "American Samoa", elo: 1500, change: 0, description: "Tropical paradise with coral reefs, rainforests, and volcanic mountains." },
      { name: "Arches", emoji: "🎯", state: "Utah", elo: 1500, change: 0, description: "Over 2,000 natural sandstone arches including the iconic Delicate Arch." },
      { name: "Badlands", emoji: "🏔️", state: "South Dakota", elo: 1500, change: 0, description: "Striking geological formations and rich fossil beds in the Great Plains." },
      { name: "Big Bend", emoji: "🌵", state: "Texas", elo: 1500, change: 0, description: "Desert wilderness along the Rio Grande with diverse ecosystems." },
      { name: "Biscayne", emoji: "🐠", state: "Florida", elo: 1500, change: 0, description: "Underwater coral reef paradise accessible mainly by boat." },
      { name: "Black Canyon of the Gunnison", emoji: "⚫", state: "Colorado", elo: 1500, change: 0, description: "Deep, narrow canyon with dramatic dark walls and sheer cliffs." },
      { name: "Bryce Canyon", emoji: "🏜️", state: "Utah", elo: 1500, change: 0, description: "Famous for its unique geological structures called hoodoos." },
      { name: "Canyonlands", emoji: "🏞️", state: "Utah", elo: 1500, change: 0, description: "Vast landscape of canyons, mesas, and buttes carved by the Colorado River." },
      { name: "Capitol Reef", emoji: "🍑", state: "Utah", elo: 1500, change: 0, description: "Historic pioneer settlement and colorful geological formations." },
      { name: "Carlsbad Caverns", emoji: "🦇", state: "New Mexico", elo: 1500, change: 0, description: "Underground limestone chambers including the famous Big Room." },
      { name: "Channel Islands", emoji: "🏖️", state: "California", elo: 1500, change: 0, description: "California's Galápagos with diverse marine life and endemic species." },
      { name: "Congaree", emoji: "🌳", state: "South Carolina", elo: 1500, change: 0, description: "Old-growth bottomland hardwood forest with champion trees." },
      { name: "Crater Lake", emoji: "🌋", state: "Oregon", elo: 1500, change: 0, description: "Deep blue lake formed in a volcanic caldera with crystal-clear waters." },
      { name: "Cuyahoga Valley", emoji: "🚂", state: "Ohio", elo: 1500, change: 0, description: "Historic railroad, waterfalls, and scenic Ohio countryside." },
      { name: "Death Valley", emoji: "☀️", state: "California/Nevada", elo: 1500, change: 0, description: "Hottest, driest, and lowest place in North America." },
      { name: "Denali", emoji: "🏔️", state: "Alaska", elo: 1500, change: 0, description: "North America's highest peak and vast Alaskan wilderness." },
      { name: "Dry Tortugas", emoji: "🏰", state: "Florida", elo: 1500, change: 0, description: "Historic fort on a remote island with excellent snorkeling." },
      { name: "Everglades", emoji: "🐊", state: "Florida", elo: 1500, change: 0, description: "Vast wetland ecosystem home to alligators and diverse bird life." },
      { name: "Gates of the Arctic", emoji: "🐻", state: "Alaska", elo: 1500, change: 0, description: "Remote wilderness above the Arctic Circle with no roads or trails." },
      { name: "Gateway Arch", emoji: "🎪", state: "Missouri", elo: 1500, change: 0, description: "Iconic 630-foot arch symbolizing westward expansion." },
      { name: "Glacier", emoji: "❄️", state: "Montana", elo: 1500, change: 0, description: "Crown of the Continent with pristine lakes and mountain peaks." },
      { name: "Glacier Bay", emoji: "🧊", state: "Alaska", elo: 1500, change: 0, description: "Tidewater glaciers, fjords, and abundant marine wildlife." },
      { name: "Grand Canyon", emoji: "🏜️", state: "Arizona", elo: 1500, change: 0, description: "One of the world's most famous natural wonders carved by the Colorado River." },
      { name: "Grand Teton", emoji: "⛰️", state: "Wyoming", elo: 1500, change: 0, description: "Dramatic mountain range rising abruptly from Jackson Hole valley." },
      { name: "Great Basin", emoji: "🌌", state: "Nevada", elo: 1500, change: 0, description: "Ancient bristlecone pines and some of the darkest night skies." },
      { name: "Great Sand Dunes", emoji: "🏔️", state: "Colorado", elo: 1500, change: 0, description: "North America's tallest sand dunes against the Sangre de Cristo Mountains." },
      { name: "Great Smoky Mountains", emoji: "🌲", state: "Tennessee/N. Carolina", elo: 1500, change: 0, description: "America's most visited park with diverse wildlife and historic cabins." },
      { name: "Guadalupe Mountains", emoji: "🦎", state: "Texas", elo: 1500, change: 0, description: "Highest peaks in Texas and diverse desert ecosystem." },
      { name: "Haleakalā", emoji: "🌺", state: "Hawaii", elo: 1500, change: 0, description: "Massive shield volcano with otherworldly summit crater." },
      { name: "Hawaiʻi Volcanoes", emoji: "🌋", state: "Hawaii", elo: 1500, change: 0, description: "Active volcanoes creating new land and unique volcanic landscapes." },
      { name: "Hot Springs", emoji: "♨️", state: "Arkansas", elo: 1500, change: 0, description: "Historic bathhouses and naturally heated thermal springs." },
      { name: "Indiana Dunes", emoji: "🏖️", state: "Indiana", elo: 1500, change: 0, description: "Diverse ecosystems along Lake Michigan's southern shore." },
      { name: "Isle Royale", emoji: "🐺", state: "Michigan", elo: 1500, change: 0, description: "Remote island wilderness with wolves, moose, and pristine lakes." },
      { name: "Joshua Tree", emoji: "🌵", state: "California", elo: 1500, change: 0, description: "Unique desert landscape where Mojave and Colorado deserts meet." },
      { name: "Katmai", emoji: "🐻", state: "Alaska", elo: 1500, change: 0, description: "Brown bears fishing for salmon at Brooks Falls." },
      { name: "Kenai Fjords", emoji: "🐋", state: "Alaska", elo: 1500, change: 0, description: "Glacial fjords and abundant marine wildlife near Seward." },
      { name: "Kings Canyon", emoji: "🌲", state: "California", elo: 1500, change: 0, description: "Deep canyons and giant sequoia groves in the Sierra Nevada." },
      { name: "Kobuk Valley", emoji: "🏔️", state: "Alaska", elo: 1500, change: 0, description: "Arctic wilderness with massive sand dunes and caribou migration." },
      { name: "Lake Clark", emoji: "🏔️", state: "Alaska", elo: 1500, change: 0, description: "Diverse landscape from coast to interior Alaska wilderness." },
      { name: "Lassen Volcanic", emoji: "🌋", state: "California", elo: 1500, change: 0, description: "All four types of volcanoes and hydrothermal features." },
      { name: "Mammoth Cave", emoji: "🕳️", state: "Kentucky", elo: 1500, change: 0, description: "World's longest known cave system with over 400 miles mapped." },
      { name: "Mesa Verde", emoji: "🏛️", state: "Colorado", elo: 1500, change: 0, description: "Ancestral Puebloan cliff dwellings and archaeological sites." },
      { name: "Mount Rainier", emoji: "🏔️", state: "Washington", elo: 1500, change: 0, description: "Iconic stratovolcano with glaciers, wildflower meadows, and old-growth forests." },
      { name: "New River Gorge", emoji: "🌊", state: "West Virginia", elo: 1500, change: 0, description: "Ancient river cutting through Appalachian Mountains with world-class whitewater." },
      { name: "North Cascades", emoji: "⛰️", state: "Washington", elo: 1500, change: 0, description: "Rugged alpine landscape with jagged peaks and pristine wilderness." },
      { name: "Olympic", emoji: "🌲", state: "Washington", elo: 1500, change: 0, description: "Diverse ecosystems from temperate rainforests to glaciated peaks." },
      { name: "Petrified Forest", emoji: "🪨", state: "Arizona", elo: 1500, change: 0, description: "Ancient petrified wood and colorful badlands with petroglyphs." },
      { name: "Pinnacles", emoji: "🪨", state: "California", elo: 1500, change: 0, description: "Rock formations from ancient volcanic eruptions and California condors." },
      { name: "Redwood", emoji: "🌲", state: "California", elo: 1500, change: 0, description: "World's tallest trees in ancient coastal redwood forests." },
      { name: "Rocky Mountain", emoji: "🏔️", state: "Colorado", elo: 1500, change: 0, description: "High-altitude wilderness with 14,000-foot peaks and alpine lakes." },
      { name: "Saguaro", emoji: "🌵", state: "Arizona", elo: 1500, change: 0, description: "Iconic giant saguaro cacti in the Sonoran Desert." },
      { name: "Sequoia", emoji: "🌲", state: "California", elo: 1500, change: 0, description: "Giant sequoia trees including General Sherman, the largest tree on Earth." },
      { name: "Shenandoah", emoji: "🍂", state: "Virginia", elo: 1500, change: 0, description: "Blue Ridge Mountains with waterfalls, wildlife, and scenic Skyline Drive." },
      { name: "Theodore Roosevelt", emoji: "🦬", state: "North Dakota", elo: 1500, change: 0, description: "Badlands, prairie, and wildlife where a president found conservation inspiration." },
      { name: "Virgin Islands", emoji: "🏝️", state: "U.S. Virgin Islands", elo: 1500, change: 0, description: "Coral reefs, tropical forests, and pristine beaches in the Caribbean." },
      { name: "Voyageurs", emoji: "🛶", state: "Minnesota", elo: 1500, change: 0, description: "Wilderness waterways along the Canadian border with abundant wildlife." },
      { name: "White Sands", emoji: "🏜️", state: "New Mexico", elo: 1500, change: 0, description: "Gleaming white gypsum dunes in the Chihuahuan Desert." },
      { name: "Wind Cave", emoji: "🕳️", state: "South Dakota", elo: 1500, change: 0, description: "Complex cave system and mixed-grass prairie with bison and elk." },
      { name: "Wrangell-St. Elias", emoji: "🏔️", state: "Alaska", elo: 1500, change: 0, description: "Largest national park with massive glaciers and North America's highest peaks." },
      { name: "Yellowstone", emoji: "🌋", state: "Wyoming/Montana/Idaho", elo: 1500, change: 0, description: "World's first national park with geysers, hot springs, and diverse wildlife." },
      { name: "Yosemite", emoji: "🏔️", state: "California", elo: 1500, change: 0, description: "Iconic granite cliffs, waterfalls, and giant sequoias in the Sierra Nevada." },
      { name: "Zion", emoji: "🏔️", state: "Utah", elo: 1500, change: 0, description: "Towering sandstone cliffs and narrow slot canyons in southern Utah." }
    ];

    nationalParks.forEach(park => {
      const id = randomUUID();
      this.parks.set(id, { ...park, id });
    });
  }

  async getAllParks(): Promise<Park[]> {
    return Array.from(this.parks.values());
  }

  async getParkById(id: string): Promise<Park | undefined> {
    return this.parks.get(id);
  }

  async createPark(insertPark: InsertPark): Promise<Park> {
    const id = randomUUID();
    const park: Park = { 
      id,
      name: insertPark.name,
      emoji: insertPark.emoji,
      state: insertPark.state,
      description: insertPark.description,
      elo: insertPark.elo || 1500,
      change: insertPark.change || 0
    };
    this.parks.set(id, park);
    return park;
  }

  async updateParkElo(id: string, elo: number, change: number): Promise<Park | undefined> {
    const park = this.parks.get(id);
    if (!park) return undefined;
    
    const updatedPark = { ...park, elo, change };
    this.parks.set(id, updatedPark);
    return updatedPark;
  }

  async createVote(insertVote: InsertVote): Promise<Vote> {
    const id = randomUUID();
    const vote: Vote = { 
      ...insertVote, 
      id,
      createdAt: new Date().toISOString()
    };
    this.votes.set(id, vote);
    return vote;
  }

  async getTotalVotes(): Promise<number> {
    return this.votes.size;
  }
}

export const storage = new MemStorage();
