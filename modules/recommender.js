const Recommender = {

  scoreProblem(problem, userRating, weakTags) {
    let score = 0;

    // Rating gap
    score += Math.max(0, 200 - Math.abs(problem.rating - userRating));

    // Weak tag bonus
    problem.tags.forEach(tag => {
      if (weakTags.includes(tag)) score += 50;
    });

    return score;
  }

};
