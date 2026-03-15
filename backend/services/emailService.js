const nodemailer = require('nodemailer');

function buildEmailBody({ recipe, shoppingList, preferences }) {
  const allergyText = preferences.allergies.length ? preferences.allergies.join(', ') : 'None';
  const shoppingText = shoppingList.length
    ? shoppingList.map((item) => `- ${item.name}: ${item.quantity} ${item.unit}`).join('\n')
    : '- None (you have everything)';

  return `Hello,

Here is the shopping list for your recipe.

Recipe: ${recipe.name}
Servings: ${preferences.servings}
Cooking style: ${preferences.budgetMode}
Meal type: ${preferences.mealType}
Allergy restrictions: ${allergyText}

Shopping list:
${shoppingText}

Enjoy your meal!`;
}

async function sendShoppingEmail({ recipe, shoppingList, email, preferences }) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const from = process.env.EMAIL_FROM;
  const override = process.env.EMAIL_OVERRIDE;

  if (!smtpHost || !smtpUser || !smtpPass || !from) {
    throw new Error('Missing SMTP configuration. Please set environment variables.');
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass
    }
  });

  const to = override || email;
  if (!to) {
    throw new Error('No recipient email provided.');
  }

  await transporter.sendMail({
    from,
    to,
    subject: 'Kitchen Shopping List – Recipe Ingredients',
    text: buildEmailBody({ recipe, shoppingList, preferences })
  });
}

module.exports = {
  sendShoppingEmail
};
