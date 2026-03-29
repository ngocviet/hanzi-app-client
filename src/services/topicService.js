const Topic = require("../models/Topic");

class TopicService {
  async createTopic(data) {
    return await Topic.create(data);
  }

  async getAllTopics() {
    return await Topic.find().sort({ createdAt: -1 });
  }

  async getTopicById(id) {
    return await Topic.findById(id);
  }

  async updateTopic(id, data) {
    return await Topic.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteTopic(id) {
    return await Topic.findByIdAndDelete(id);
  }
}

module.exports = new TopicService();