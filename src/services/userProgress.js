const UserProgress = require("../models/UserProgress");

class ProgressService {

  async get(userId, hanziId) {
    return await UserProgress.findOne({ userId, hanziId });
  }

  async createOrUpdate(userId, hanziId, isCorrect) {
    
    let progress = await UserProgress.findOne({ userId, hanziId });

    if (!progress) {
      progress = new UserProgress({
        userId,
        hanziId,
        seenCount: 0,
        correctCount: 0,
      });
    }

    progress.seenCount += 1;

    if (isCorrect) {
      progress.correctCount += 1;
    }

    // 🧠 mastery calculation
    progress.mastery =
      progress.correctCount / progress.seenCount;

    progress.lastReviewedAt = new Date();

    // 🔥 SRS simple logic (có thể nâng cấp sau)
    const now = new Date();

    if (progress.mastery >= 0.8) {
      progress.nextReviewAt = new Date(now.getTime() + 1000 * 60 * 60 * 24 * 3); // 3 days
    } else if (progress.mastery >= 0.5) {
      progress.nextReviewAt = new Date(now.getTime() + 1000 * 60 * 60 * 24); // 1 day
    } else {
      progress.nextReviewAt = new Date(now.getTime() + 1000 * 60 * 30); // 30 min
    }

    await progress.save();

    return progress;
  }

  // 🧠 lấy danh sách chữ cần ôn hôm nay
  async getTodayReview(userId) {
    const now = new Date();

    return await UserProgress.find({
      userId,
      nextReviewAt: { $lte: now }
    }).populate("hanziId");
  }
}

module.exports = new ProgressService();