const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Meditation = require('../models/Meditation');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const meditations = [
    {
        title: "Rainy Night Sleep",
        category: "Sleep",
        duration: "10 min",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Reliable test URL
        imageUrl: "https://images.unsplash.com/photo-1511296933631-18b11d81d64b?q=80&w=1000&auto=format&fit=crop",
        description: "Drift off to the soothing rhythm of gentle rain."
    },
    {
        title: "Morning Focus",
        category: "Focus",
        duration: "5 min",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3",
        imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop",
        description: "Clear your mind and set a positive intention for the day."
    },
    {
        title: "Anxiety Relief Breathing",
        category: "Anxiety",
        duration: "3 min",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3",
        imageUrl: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=1000&auto=format&fit=crop",
        description: "A quick grounding session to reduce panic and stress."
    },
    {
        title: "Forest Walk Visualization",
        category: "Relaxation",
        duration: "15 min",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000&auto=format&fit=crop",
        description: "Take a mental walk through a calm, green forest."
    },
    {
        title: "Deep Om Chanting",
        category: "Relaxation",
        duration: "10 min",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
        imageUrl: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=1000&auto=format&fit=crop",
        description: "Traditional Om chanting for deep spiritual relaxation."
    },
    {
        title: "Study Beats",
        category: "Focus",
        duration: "20 min",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
        imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop",
        description: "Lo-fi beats to help you concentrate on work or study."
    },
    {
        title: "White Noise for Sleep",
        category: "Sounds",
        duration: "30 min",
        audioUrl: "https://actions.google.com/sounds/v1/ambiences/coffee_shop.ogg", // Using Google Actions sound library for reliability
        imageUrl: "https://images.unsplash.com/photo-1520206183501-b80df610434f?q=80&w=1000&auto=format&fit=crop",
        description: "Consistent white noise to block out distractions and aid sleep."
    },
    {
        title: "Heavy Rain & Thunder",
        category: "Sounds",
        duration: "15 min",
        audioUrl: "https://actions.google.com/sounds/v1/weather/thunderstorm.ogg",
        imageUrl: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1000&auto=format&fit=crop",
        description: "Deep thunder and heavy rain for cozy relaxation."
    },
    {
        title: "Ocean Waves",
        category: "Sounds",
        duration: "20 min",
        audioUrl: "https://actions.google.com/sounds/v1/water/waves_crashing.ogg",
        imageUrl: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=1000&auto=format&fit=crop",
        description: "Rhythmic ocean waves to calm your breathing."
    },
    {
        title: "Binaural Sleep Theta Waves",
        category: "Sleep",
        duration: "10 min",
        audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3",
        imageUrl: "https://images.unsplash.com/photo-1541781777631-fa182f507295?q=80&w=1000&auto=format&fit=crop",
        description: "Theta waves designed to induce deep REM sleep."
    }
];

const importData = async () => {
    try {
        await connectDB();

        await Meditation.deleteMany(); // Clear existing
        console.log('Data Destroyed...');

        await Meditation.insertMany(meditations);
        console.log('Data Imported!');

        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
