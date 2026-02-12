const mongoose = require('mongoose');

const lectureSchema = new mongoose.Schema({
    title: String,
    time: String,
    type: { type: String, enum: ['video', 'project', 'quiz'], default: 'video' },
    free: { type: Boolean, default: false }
});

const moduleSchema = new mongoose.Schema({
    title: String,
    duration: String,
    lectures: [lectureSchema]
});

const courseSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subtitle: String,
    instructor: String,
    rating: Number,
    reviews: Number,
    students: Number,
    lastUpdated: String,
    price: String,
    originalPrice: String,
    language: String,
    duration: String,
    lecturesCount: Number,
    level: String,
    description: String,
    whatYouWillLearn: [String],
    curriculum: [moduleSchema]
});

module.exports = mongoose.model('Course', courseSchema);
