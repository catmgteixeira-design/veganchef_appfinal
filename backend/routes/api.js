const express = require('express');
const router = express.Router();

const { generateRecipe } = require('../services/recipeService');
const { sendShoppingEmail } = require('../services/emailService');

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post('/generate', (req, res) => {
  try {
    const { email, ingredients } = req.body;

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ error: 'Please provide at least one ingredient.' });
    }

    const result = generateRecipe(req.body);
    res.json(result);
  } catch (err) {
    console.error('generate error', err);
    res.status(500).json({ error: 'Unable to generate recipe' });
  }
});

router.post('/send-email', async (req, res) => {
  try {
    const { recipe, shoppingList, email, preferences } = req.body;

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'Invalid email address.' });
    }
    if (!recipe || typeof recipe !== 'object') {
      return res.status(400).json({ error: 'Invalid recipe data.' });
    }

    await sendShoppingEmail({ recipe, shoppingList, email, preferences });
    res.json({ ok: true });
  } catch (err) {
    console.error('email error', err);
    res.status(500).json({ error: 'Unable to send email' });
  }
});

module.exports = router;
