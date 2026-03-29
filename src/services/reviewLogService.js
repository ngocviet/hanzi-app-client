const ReviewLog = require("../models/ReviewLog");

class ReviewLogService {

  async create(data) {
    return await ReviewLog.create(data);
  }

  async getByUser(userId) {
    return await ReviewLog.find({ userId })
      .sort({ createdAt: -1 });
  }

  async getByHanzi(hanziId) {
    return await ReviewLog.find({ hanziId });
  }

  // 📊 thống kê sai nhiều
  async getErrorRate(userId) {
    return await ReviewLog.aggregate([
      { $match: { userId } },
      {
        $group: {
          _id: "$hanziId",
          total: { $sum: 1 },
          wrong: {
            $sum: {
              $cond: [{ $eq: ["$isCorrect", false] }, 1, 0]
            }
          }
        }
      }
    ]);
  }
}

module.exports = new ReviewLogService();