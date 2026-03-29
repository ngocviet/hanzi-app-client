const Lesson = require("../models/Lesson");

class LessonService {

  async create(data) {
    return await Lesson.create(data);
  }

  async getAll() {
    return await Lesson.find()
      .populate("hanziIds");
  }

  async getById(id) {
    return await Lesson.findById(id)
      .populate("hanziIds");
  }

  // 🧠 lấy lesson + full hanzi (quan trọng cho UI học)
  async getLessonWithWords(id) {
    return await Lesson.findById(id)
      .populate({
        path: "hanziIds",
      });
  }

  async update(id, data) {
    return await Lesson.findByIdAndUpdate(id, data, {
      new: true,
    });
  }

  async delete(id) {
    return await Lesson.findByIdAndDelete(id);
  }
}

module.exports = new LessonService();