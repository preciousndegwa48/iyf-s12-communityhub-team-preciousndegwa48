const express = require('express');
const router = express.Router();
const { posts } = require('../data/store');


router.get('/', (req, res) => {
  let result = [...posts];
  const { author, search, page = 1, limit = 10, sort } = req.query;

  
  if (author) {
    result = result.filter(p => p.author.toLowerCase() === author.toLowerCase());
  }

  
  if (search) {
    result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  }

  
  if (sort === 'newest') {
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } else if (sort === 'oldest') {
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  }

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const startIndex = (pageNum - 1) * limitNum;
  const paginated = result.slice(startIndex, startIndex + limitNum);

  res.json({
    total: result.length,
    page: pageNum,
    limit: limitNum,
    totalPages: Math.ceil(result.length / limitNum),
    data: paginated
  });
});

module.exports = router;
